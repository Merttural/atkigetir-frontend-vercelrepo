import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="tr" className="scroll-smooth">
      <Head>
        {/* Meta tags */}
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#3b82f6" />
        
        {/* PWA Meta Tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Atkigetir" />
        <meta name="msapplication-TileColor" content="#3b82f6" />

        {/* Favicon and Icons */}
        <link rel="icon" href="/images/atkigetir-logo.png" type="image/png" />
        <link rel="shortcut icon" href="/images/atkigetir-logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/atkigetir-logo.png" />
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <body className="bg-white text-black">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
