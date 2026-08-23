import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/images/logo.png" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- static @font-face sheet in /public; a plain link keeps its font URLs untouched by the bundler */}
        <link rel="stylesheet" type="text/css" href="/css/typography.css" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
