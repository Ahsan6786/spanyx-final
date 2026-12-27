export const GTM_CONTAINER_ID = 'GTM-N3FW7CDM';

export interface ConsentCategories {
  necessary: boolean;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

let lastLeadEventKey = '';
let lastLeadEventTs = 0;

function isAdminPath(pathname?: string): boolean {
  const path =
    pathname ??
    (typeof window !== 'undefined' ? window.location.pathname : '');
  return path.startsWith('/admin');
}

export function pushToDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined' || isAdminPath()) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function updateGoogleConsent(prefs: ConsentCategories): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const gtagFn =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  gtagFn('consent', 'update', {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: prefs.marketing ? 'granted' : 'denied',
    ad_personalization: prefs.marketing ? 'granted' : 'denied',
    functionality_storage: prefs.functional ? 'granted' : 'denied',
    personalization_storage: prefs.functional ? 'granted' : 'denied',
    security_storage: 'granted',
  });

  if (!isAdminPath()) {
    window.dataLayer.push({
      event: 'consent_update',
      analytics_consent: prefs.analytics,
      marketing_consent: prefs.marketing,
      functional_consent: prefs.functional,
    });
  }
}

export function trackVirtualPageView(
  pagePath: string,
  pageLocation: string,
  pageTitle: string
): void {
  if (isAdminPath(pagePath)) return;
  pushToDataLayer({
    event: 'virtual_page_view',
    page_path: pagePath,
    page_location: pageLocation,
    page_title: pageTitle,
  });
}

export type LeadConversionType =
  | 'demo_request'
  | 'contact_inquiry'
  | 'blog_consultation'
  | 'xsearch_inquiry';

export function trackLeadConversion(params: {
  formName: string;
  leadType: LeadConversionType;
  interestedService?: string;
  pagePath?: string;
}): void {
  if (typeof window === 'undefined') return;
  const pagePath = params.pagePath || window.location.pathname;
  if (isAdminPath(pagePath)) return;

  const dedupKey = `${params.formName}:${params.leadType}:${pagePath}`;
  const now = Date.now();
  if (dedupKey === lastLeadEventKey && now - lastLeadEventTs < 2000) {
    return;
  }
  lastLeadEventKey = dedupKey;
  lastLeadEventTs = now;

  pushToDataLayer({
    event: 'generate_lead',
    form_name: params.formName,
    lead_type: params.leadType,
    interested_service: params.interestedService || 'General Inquiry',
    page_path: pagePath,
  });
}
