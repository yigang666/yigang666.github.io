import Head from 'next/head';
import {useRouter} from 'next/router';
import {useLang, localizedPath} from '../lib/i18n';
const origin='https://liyigang.org';
const normalize=(p:string)=>{const clean=p.split(/[?#]/)[0];return clean.endsWith('/')?clean:clean+'/';};
export default function Seo(){
  const {lang}=useLang(); const {asPath}=useRouter();
  const path=normalize(localizedPath(asPath,'en')) === '/contact/' ? '/' : asPath;
  const en=normalize(localizedPath(path,'en'));const zh=normalize(localizedPath(path,'zh'));
  const canonical=origin+(lang==='zh'?zh:en);
  const section=en.split('/')[1] || 'about';
  const names:Record<string,string>={about:'Portfolio',resume:'Resume',projects:'Projects',blog:'Technical Blog',contact:'Contact'};
  const title='Yigang Li | '+(names[section] || 'Portfolio')+' | System Engineer';
  const description=lang==='zh'?'李奕钢的技术作品集：系统工程、Linux、基础设施运维与自动化。':'Yigang Li — RHCSA-certified system engineer in Singapore. Infrastructure operations, Linux, automation and technical projects.';
  return <Head><meta name="description" content={description} key="description"/><link rel="canonical" href={canonical}/><link rel="alternate" hrefLang="en" href={origin+en}/><link rel="alternate" hrefLang="zh-CN" href={origin+zh}/><link rel="alternate" hrefLang="x-default" href={origin+en}/><meta property="og:type" content="website"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/><meta property="og:locale" content={lang==='zh'?'zh_CN':'en_SG'}/><meta property="og:image" content={origin+"/social.png"}/><meta property="og:image:alt" content="Yigang Li"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta name="twitter:card" content="summary_large_image"/></Head>;
}
