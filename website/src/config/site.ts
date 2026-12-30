// Zentrale Angaben der Website (Stand der Angaben: 30.12.2026).
export const site = {
  name: 'Spots',
  tagline: 'Dein Radar für die Nacht',
  description: 'Spots zeigt dir live auf der Karte, wo heute Nacht in deiner Nähe etwas los ist: Partys, Clubs, Konzerte und Events – mit echten Eindrücken von vor Ort.',
  contactEmail: 'kontakt@spots-app.de', // Postfach bei IONOS
  partnerEmail: '', // eigene Mail für Veranstalter; leer = contactEmail (so entschieden am 30.12.2026)
  appStoreUrl: '', // Link zum App Store, sobald die App dort ist. Leer = „Bald verfügbar“
  playStoreUrl: '', // Link zu Google Play, sobald die App dort ist. Leer = „Bald verfügbar“
  instagramUrl: '', // noch kein Profil; leer = kein Link in der Fußzeile
  tiktokUrl: '', // noch kein Profil; leer = kein Link in der Fußzeile
  legal: {
    company: 'Noyan Komac und Jacint Kakucs',
    legalForm: 'GbR',
    representatives: 'Noyan Komac und Jacint Kakucs',
    street: 'Sophienstraße 51',
    city: '76133 Karlsruhe',
    phone: '01575 8163068',
    vatId: '', // keine USt-IdNr.; leer = Zeile erscheint nicht
    register: '', // kein Registereintrag; leer = Zeile erscheint nicht
    responsible: 'Noyan Komac und Jacint Kakucs, Sophienstraße 51, 76133 Karlsruhe',
    hosting: 'Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA', // Anschrift laut netlify.com/privacy (30.12.2026)
    supabaseRegion: 'EU (Frankfurt)', // eu-central-1, am 30.12.2026 bestätigt
  },
} as const;

/** Wert oder sichtbarer Platzhalter. */
export const todo = (value: string, label: string) => value || `[TODO: ${label}]`;
export const partnerEmail = () => site.partnerEmail || site.contactEmail;
