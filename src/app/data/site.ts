

export interface Phone {
  label: string;
  display: string;

  tel: string;
}

export const SITE = {
  name: 'FoodSquare',
  slogan: 'The real taste',
  address: {
    line1: 'Espace restauration, Douala Grand Mall (boutique F23)',
    line2: 'Bonapriso / Texaco Aéroport, Douala',
  },
  phones: {
    commande: { label: 'Commande et WhatsApp', display: '+237 678 363 656', tel: '+237678363656' } as Phone,
    restaurant: { label: 'Restaurant', display: '+237 655 14 14 15', tel: '+237655141415' } as Phone,
  },

  whatsapp: '237678363656',
  payment: 'Espèces et paiement mobile',
  facebook: [
    { label: 'Facebook : Foodsquare Restaurant', url: 'https://www.facebook.com/Restaurant.Yaounde/' },
  ],
  instagramUrl: 'https://www.instagram.com/foodsquare237/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Douala+Grand+Mall+Bonapriso',
  hours: {
    weekLabel: 'Mardi – Dimanche',
    weekShort: 'Mar – Dim',
    week: '7h00 – 22h00',
    mondayLabel: 'Lundi et jours fériés',
    mondayShort: 'Lundi et fériés',
    monday: '7h00 – 21h30',
  },
};

export const PHONE_LIST: Phone[] = [SITE.phones.commande, SITE.phones.restaurant];

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}


export function todayHours(now = new Date()): { open: string; close: string; isOpen: boolean } {
  const douala = new Date(now.getTime() + (now.getTimezoneOffset() + 60) * 60000);
  const early = douala.getDay() === 1 || isPublicHoliday(douala);
  const minutes = douala.getHours() * 60 + douala.getMinutes();
  const closeMin = early ? 21 * 60 + 30 : 22 * 60;
  return {
    open: '7h00',
    close: early ? '21h30' : '22h00',
    isOpen: minutes >= 7 * 60 && minutes < closeMin,
  };
}


export function isPublicHoliday(d: Date): boolean {
  const md = `${d.getMonth() + 1}-${d.getDate()}`;
  if (['1-1', '2-11', '5-1', '5-20', '8-15', '12-25'].includes(md)) return true;
  const easter = easterSunday(d.getFullYear());
  const offset = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - easter) / 86400000);
  return offset === -2 || offset === 39; // Vendredi saint, Ascension
}


function easterSunday(y: number): number {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(y, month - 1, day);
}
