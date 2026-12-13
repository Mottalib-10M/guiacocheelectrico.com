import type { Locale } from './routes';
const es = {
  updatedOn: 'Actualizado el', editorialPolicy: 'Política editorial', contactLabel: 'Contacto', reviewedBy: 'Revisado por',
  skipToContent: 'Ir al contenido', mainNav: 'Navegación principal', breadcrumbLabel: 'Ruta', breadcrumbHome: 'Inicio', menuOpen: 'Abrir el menú',
  faqTitle: 'Preguntas frecuentes', relatedCalculators: 'Páginas relacionadas', sourcesTitle: 'Fuentes', writtenBy: 'Escrito por',
  asOf: 'Datos de', lastUpdated: 'fuentes leídas el', footerValidated: 'Fuentes: BOE (Real Decreto 609/2026 y convocatorias), Ministerio de Industria y Turismo (Lista Blanca) y webs españolas de cada marca, cada una con su fecha', footerBrowser: 'Sin registro · sin correo ni teléfono · resultado al instante · gratis',
  footerDisclaimer: 'Sitio independiente publicado por Radif Partners. No somos un concesionario, una empresa de renting ni un organismo público: no vendemos coches, no pasamos tus datos a nadie y no cobramos comisiones. La ayuda que se muestra es una estimación calculada con el texto del Real Decreto 609/2026; la concede o la deniega el Ministerio de Industria y Turismo, y depende de que haya fondos. El precio que vale es el de la factura del concesionario.', footerPopular: '', notFound: 'Esta página no existe.',
  readMore: 'Seguir leyendo',
  editore: ['Sitio publicado por ', ' (la sociedad que gestiona este sitio), sin vínculos con marcas, concesionarios, empresas de renting ni instaladores de cargadores.'],
  gratis: 'Gratis e independiente. No vendemos coches y no pedimos nombre, correo ni teléfono.', tuttePagine: 'Todas las páginas',
};
const en: typeof es = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'sources read on', footerValidated: 'Sources: Spanish official gazette (Royal Decree 609/2026 and calls for applications), Ministry of Industry and Tourism (white list) and each brand’s Spanish website, each with its date', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a car dealer, a leasing company or a public body: we sell no car, pass on no details and take no commission. The grant shown is an estimate only, worked out from the text of Royal Decree 609/2026; the Ministry of Industry and Tourism grants or refuses it, and only while funds last. The price that counts is the one on the dealer’s invoice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
  editore: ['Site published by ', ' (the company that runs this site), with no link to any car brand, dealer, leasing company or charger installer.'],
  gratis: 'Free and independent. We sell no car and ask for no name, e-mail or phone number.', tuttePagine: 'All pages',
};
export function t(lang: Locale) { return lang === 'en' ? en : es; }
