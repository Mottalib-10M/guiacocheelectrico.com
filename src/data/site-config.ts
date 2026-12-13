/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://guiacocheelectrico.com";
export const SITE_NAMES: Record<string, string> = {"es": "Guía Coche Eléctrico", "en": "Guía Coche Eléctrico"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Coche Eléctrico";
export const LANG_TAGS: Record<string, string> = {"es": "es-ES", "en": "en-ES"};
export const OG_LOCALES: Record<string, string> = {"es": "es_ES", "en": "en_GB"};
export const LOCALE_TAG = 'es-ES';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-12-12';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (pied de page, place de la FAQ et des sources) : accueils ≤ 30 % de blocs communs (check-regles, 2026-12-03). */
export const TRAME_VARIANTE = 2;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"es": "Editor independiente de una guía de coches eléctricos en España: fichas con el precio que anuncia cada marca, autonomía WLTP, batería y carga, y la ayuda del Programa Auto+ calculada con el Real Decreto 609/2026", "en": "Independent publisher of a guide to electric cars in Spain: model pages with the price each brand advertises, WLTP range, battery and charging, and the Programa Auto+ grant worked out from Royal Decree 609/2026"};
export const AUTHOR_DESC: Record<string, string> = {"es": "Radif Partners lee cada dato en su fuente: el precio y la letra pequeña en la web española de la marca, la fórmula de la ayuda en el BOE y la Lista Blanca del Ministerio de Industria y Turismo. Con esos datos tu navegador calcula la ayuda que correspondería a cada coche. No vendemos coches, renting ni cargadores, y no pedimos tus datos.", "en": "Radif Partners reads every figure at its source: the price and its small print on the brand's Spanish website, the grant formula in the Spanish official gazette (BOE) and the Ministry of Industry's white list. From those figures your browser works out the grant each car would get. We sell no cars, leases or chargers, and we ask for none of your details."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"es": ["Precios de coches eléctricos en España", "Programa Auto+ (Real Decreto 609/2026)", "Lista Blanca del Programa Auto+", "Autonomía WLTP", "Batería y carga de coches eléctricos", "Coches eléctricos baratos", "SUV eléctricos"], "en": ["Electric car prices in Spain", "Programa Auto+ grant (Royal Decree 609/2026)", "Programa Auto+ white list", "WLTP range", "Electric car batteries and charging", "Cheap electric cars in Spain", "Electric SUVs in Spain"]};
export const CONTACT_EMAIL = "contacto@guiacocheelectrico.com";
export const THEME_COLOR = '#A3171C';
export const LOGO_SYMBOL = 'EV';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-XPD142R12P';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmofg8v8t';
export const INDEXNOW_KEY = '6bef40f43a20750a3dddbc245f22ac17';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Francia / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
