import Head from 'next/head';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useLang, localizedPath } from '../lib/i18n';

// Compatibility route for previously shared contact URLs on static hosting.
export default function ContactRedirect() {
  const router = useRouter();
  const { lang } = useLang();
  const destination = localizedPath('/', lang) + '#contact';
  useEffect(() => {
    if (router.isReady) void router.replace(destination);
  }, [router, router.isReady, destination]);
  return (
    <>
      <Head><title>Contact — Yigang Li</title><meta name="robots" content="noindex, follow" /></Head>
      <div className="max-w-3xl mx-auto px-8 py-20">
        <Link href={destination} className="text-[#19c37d] underline">{lang === 'zh' ? '前往联系方式' : 'Go to contact details'}</Link>
      </div>
    </>
  );
}
