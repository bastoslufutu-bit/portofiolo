import Link from "next/link";
/**
 * Sur Netlify, public/_redirects envoie déjà "/" vers /fr ou /en côté serveur.
 * Cette page sert de secours ailleurs (aperçu local, autre hébergeur) :
 * redirection selon la langue du navigateur, anglais par défaut.
 */
const redirectScript = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||"en";location.replace(/^fr/i.test(l)?"/fr":"/en");})();`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/en" />
      </noscript>
      <p style={{ fontFamily: "sans-serif", color: "#fafafa", textAlign: "center", marginTop: "40vh" }}>
        <Link href="/en" style={{ color: "#d9653b" }}>English</Link>
        {" · "}
        <Link href="/fr" style={{ color: "#d9653b" }}>Français</Link>
      </p>
    </>
  );
}
