import Head from 'next/head';
import Link from 'next/link';
import type {GetStaticPaths,GetStaticProps} from 'next';
import {cases} from '../../lib/projectCases';
import {useLang,localizedPath} from '../../lib/i18n';
type Slug=keyof typeof cases;
export default function ProjectCase({slug}:{slug:Slug}){
 const {lang}=useLang(); const item=cases[slug], c=item[lang];
 return <><Head><title>{c.title} — Yigang Li</title></Head><article className="max-w-3xl mx-auto px-6 py-16 article-body"><Link href={localizedPath('/projects/',lang)}>{lang==='zh'?'← 返回项目':'← Projects'}</Link><h1 className="text-3xl text-white font-bold mt-6 mb-6">{c.title}</h1>{c.sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}<a href={item.url}>{lang==='zh'?'查看源码及文档':'Source and documentation'} →</a></article></>;
}
export const getStaticPaths:GetStaticPaths=async()=>({paths:Object.keys(cases).map(slug=>({params:{slug}})),fallback:false});
export const getStaticProps:GetStaticProps=async({params})=>{const slug=String(params?.slug);if(!Object.prototype.hasOwnProperty.call(cases,slug))return {notFound:true};return {props:{slug}};};
