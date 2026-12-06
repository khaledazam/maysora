/**
 * Service to handle customer inquiries and lead submissions.
 * Sends leads to Google Sheets via Webhook (Google Apps Script),
 * persists to Supabase Cloud CRM, and saves locally for AdminDashboard.
 */

import { getAttributionData, trackEvent } from './analytics';
import { syncBookingToSupabase } from './supabaseClient';
import { addNewAdminBooking, type TripType } from './adminService';

export interface LeadData {
  name: string;
  phone: string;
  email?: string;
  serviceOrPackage?: string;
  messageOrNotes?: string;
  source: 'Booking Modal' | 'Contact Section' | 'Package Customizer';
  lang?: string;
}

function classifyLead(serviceOrPackage: string): { tripType: TripType; destination: string } {
  const lower = serviceOrPackage.toLowerCase();

  if (lower.includes('حج') || lower.includes('hajj')) {
    return { tripType: 'hajj', destination: 'مكة المكرمة والمشاعر' };
  }
  if (
    lower.includes('عمرة') ||
    lower.includes('umrah') ||
    lower.includes('صفوة') ||
    lower.includes('فيرمونت') ||
    lower.includes('رافلز') ||
    lower.includes('دار التوحيد')
  ) {
    return { tripType: 'umrah', destination: 'مكة المكرمة والمدينة المنورة' };
  }
  if (lower.includes('سياحة') || lower.includes('tourism') || lower.includes('travel')) {
    return { tripType: 'luxury_tourism', destination: 'خدمات السفر والسياحة' };
  }

  return {
    tripType: 'financial_advisory',
    destination: 'استشارات محاسبية ومالية (الشركات / عن بُعد)',
  };
}

export async function submitLeadToGoogleSheets(
  data: LeadData
): Promise<{ success: boolean; message?: string }> {
  const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
  const utmAttribution = getAttributionData();

  const payload = {
    ...data,
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: data.email?.trim() || 'غير محدد',
    serviceOrPackage: data.serviceOrPackage || 'استفسار عام',
    messageOrNotes: data.messageOrNotes?.trim() || 'لا توجد ملاحظات',
    timestampRiyadh: new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Riyadh' }),
    isoDate: new Date().toISOString(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    ...utmAttribution,
  };

  const { tripType, destination } = classifyLead(payload.serviceOrPackage);
  const bookingId = `BK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const bookingSource = utmAttribution.utm_source
    ? `${utmAttribution.utm_source} / ${payload.source}`
    : payload.source;

  // Trigger conversion event in Analytics & Pixels
  trackEvent('lead_submitted', {
    source: data.source,
    service: payload.serviceOrPackage,
    tripType,
    lang: data.lang,
  });

  // 1. Always persist immediately to local Admin CRM so AdminDashboard sees it even offline
  try {
    addNewAdminBooking({
      id: bookingId,
      createdAt: payload.isoDate,
      name: payload.name,
      phone: payload.phone,
      email: payload.email !== 'غير محدد' ? payload.email : undefined,
      tripType,
      destination,
      serviceOrPackage: payload.serviceOrPackage,
      status: 'new',
      notes: payload.messageOrNotes !== 'لا توجد ملاحظات' ? payload.messageOrNotes : undefined,
      source: bookingSource,
      campaign: utmAttribution.utm_campaign,
    });
  } catch {
    // Ignore localStorage quota issues
  }

  // 2. Send to Google Sheets if Webhook URL is configured
  if (webhookUrl && webhookUrl.startsWith('http')) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn('[Notice] تعذر الإرسال الفوري إلى Google Sheets، تم حفظ الطلب محلياً:', error);
    }
  }

  // 3. Send to Supabase Cloud Database
  try {
    await syncBookingToSupabase({
      id: bookingId,
      createdAt: payload.isoDate,
      name: payload.name,
      phone: payload.phone,
      email: payload.email !== 'غير محدد' ? payload.email : undefined,
      tripType,
      destination,
      serviceOrPackage: payload.serviceOrPackage,
      status: 'new',
      isArchived: false,
      notes: payload.messageOrNotes !== 'لا توجد ملاحظات' ? payload.messageOrNotes : undefined,
      source: bookingSource,
      campaign: utmAttribution.utm_campaign,
    });
  } catch {
    // Silently continue if offline
  }

  return { success: true, message: 'تم استلام بياناتك بنجاح' };
}
