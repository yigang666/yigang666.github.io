import Document, { Html, Head, Main, NextScript, type DocumentContext } from 'next/document';
export default class SiteDocument extends Document<{locale: string}> {
  static async getInitialProps(ctx: DocumentContext) {
    const props = await Document.getInitialProps(ctx);
    return {...props, locale: /^\/zh(?:\/|$)/.test(ctx.pathname) ? 'zh-CN' : 'en'};
  }
  render() {
    return <Html lang={this.props.locale || 'en'}><Head>
      <meta name="theme-color" content="#0a0a0a" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    </Head><body><Main/><NextScript/></body></Html>;
  }
}
