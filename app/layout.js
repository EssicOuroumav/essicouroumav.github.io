import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL, profile } from "./data";
import { LangProvider } from "./i18n";

// Police hébergée dans le dépôt (licence OFL, app/fonts/OFL.txt) : le build ne dépend plus de Google Fonts.
const bricolage = localFont({ src: "./fonts/bricolage-grotesque.woff2", weight: "400 700", display: "swap", variable: "--font-sans" });

const title = `${profile.name} · ${profile.title.fr} · Abidjan`;
const description =
  "Cisse Vamourou, designer & créateur de produits digitaux à Abidjan : logo et identité visuelle, site web, application mobile et motion design, de l'idée à la mise en ligne, en Côte d'Ivoire.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/` },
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
    { media: "(prefers-color-scheme: light)", color: "#fdfbf7" },
    { media: "(prefers-color-scheme: dark)", color: "#16112a" },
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
    <html lang="fr" className={bricolage.variable} suppressHydrationWarning>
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
