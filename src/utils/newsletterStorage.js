const STORAGE_KEY = 'tenerife_beach_newsletter_leads';
const DISMISS_KEY = 'tenerife_beach_newsletter_dismissed';

// Opcional: cole aqui a URL do seu Google Apps Script Web App para gravar direto no Google Sheets
export const GOOGLE_SHEETS_WEBHOOK_URL = '';

export function getNewsletterLeads() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveNewsletterLead(email, source = 'popup') {
  const normalized = email.trim().toLowerCase();
  if (!normalized || typeof window === 'undefined') return;

  const entry = {
    email: normalized,
    source,
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = getNewsletterLeads();
    const alreadyExists = existing.some((item) => item.email === normalized);
    if (!alreadyExists) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, entry]));
    }
    window.localStorage.setItem(DISMISS_KEY, 'true');
  } catch {
    // Ignore storage quota errors
  }

  if (GOOGLE_SHEETS_WEBHOOK_URL) {
    try {
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch {
      // Fallback remains stored locally
    }
  }
}

export function isNewsletterDismissed() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(DISMISS_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setNewsletterDismissed(value) {
  if (typeof window === 'undefined') return;
  try {
    if (value) {
      window.localStorage.setItem(DISMISS_KEY, 'true');
    } else {
      window.localStorage.removeItem(DISMISS_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function downloadLeadsCsv() {
  if (typeof window === 'undefined') return;
  const leads = getNewsletterLeads();
  const header = 'Email,Origen,Fecha\n';
  const rows = leads
    .map((l) => `"${l.email}","${l.source}","${l.createdAt}"`)
    .join('\n');
  const csvContent = '\uFEFF' + header + rows;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `leads-tenerife-beach-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

if (typeof window !== 'undefined') {
  window.exportTenerifeLeads = downloadLeadsCsv;
}
