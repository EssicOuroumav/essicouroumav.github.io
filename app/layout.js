import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL, profile } from "./data";
import { LangProvider } from "./i18n";

// Polices hébergées dans le dépôt (licence OFL, app/fonts/OFL.txt) : le build ne dépend pas de Google Fonts.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400" },
    { path: "./fonts/poppins-500.woff2", weight: "500" },
    { path: "./fonts/poppins-600.woff2", weight: "600" },
    { path: "./fonts/poppins-700.woff2", weight: "700" },
    { path: "./fonts/poppins-800.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-sans",
});
const poppinsItalic = localFont({ src: "./fonts/poppins-800-italique.woff2", weight: "800", style: "italic", display: "swap", variable: "--font-italic", preload: false });
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 500", display: "swap", variable: "--font-mono" });

const title = `${profile.name} · ${profile.title.fr} · Abidjan`;
const description =
  "Cisse Vamourou, designer & créateur de produits digitaux à Abidjan : logo et identité visuelle, site web, application mobile et motion design, de l'idée à la mise en ligne, en Côte d'Ivoire.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/` },
  // Preuve de propriété pour Google Search Console (compte Civ'Art) : valeur publique, à ne pas retirer.
  verification: { google: "79jX2tz5M6YmDmX9qe-HghwXx51fcnZXw1ricPYCNJQ" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title,
    description,
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: `${profile.name}, ${profile.title.fr}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.jpg`] },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1030" },
  ],
};

// GitHub Pages ne permet pas d'en-têtes HTTP : la politique de sécurité passe par une balise meta.
// 'unsafe-inline' est requis par les scripts intégrés de l'export statique Next.js.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

// Applique le thème avant l'affichage pour éviter un flash clair en mode sombre.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${poppins.variable} ${poppinsItalic.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
