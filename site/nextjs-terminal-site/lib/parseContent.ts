import fs from 'fs';
import path from 'path';

// --- Types ---

export interface AboutData {
  name: string;
  role: string;
  role_zh: string;
  location: string;
  location_zh: string;
  company: string;
  bio: string;
  bio_zh: string;
  tagline: string;
  tagline_zh: string;
  focus: string[];
  focus_zh: string[];
  technologies: string[];
  technologies_zh: string[];
}

export interface ContactData {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  role_zh: string;
  period: string;
  period_zh?: string;
  bullets: string[];
  bullets_zh: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  degree_zh: string;
  period: string;
  period_zh?: string;
}

export interface Certification {
  name: string;
  url?: string;
}

export interface ResumeSection {
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: {
    technical: string[];
    technical_zh: string[];
    certifications: Certification[];
    languages: string[];
    languages_zh: string[];
  };
}

export interface ProjectData {
  name: string;
  status: 'LIVE' | 'SOURCE' | 'INTERNAL';
  url: string | null;
  description: string;
  description_zh: string;
  tech: string[];
}

export interface BlogPost {
  title: string;
  title_zh: string;
  date: string;
  tags: string[];
  summary: string;
  summary_zh: string;
  /** URL slug for the full article. Null when the post is summary-only. */
  slug: string | null;
  /** True when content/blog/<slug>.md exists and the post links to a full article. */
  hasBody: boolean;
}

export interface SiteContent {
  about: AboutData;
  contact: ContactData;
  resume: ResumeSection;
  projects: ProjectData[];
  blog: BlogPost[];
}


type Fact = {id:string; start:string|null; end:string|null; stage?:string|null};
type Profile = {name:string;location:string;company:string;contact:Omit<ContactData,'phone'>;technologies:string[];experience:(Fact & {company:string})[];education:(Fact & {institution:string})[];certifications:Certification[];skillGroups:Record<string,string[]>;projects:(Omit<ProjectData,'description'|'description_zh'> & {id:string})[];blog:{slug:string;date:string;tags:string[]}[]};
type Locale = {about:{role:string;location:string;tagline:string;bio:string;focus:string[]};experience:Record<string,{role:string;bullets:string[]}>;education:Record<string,{degree:string}>;skillLabels:Record<string,string>;languages:string[];projects:Record<string,{description:string}>;blog:Record<string,{title:string;summary:string}>};
function readJson<T>(file:string):T {return JSON.parse(fs.readFileSync(file,'utf-8')) as T;}
function requireValue<T>(map:Record<string,T>,id:string,kind:string):T {const value=map[id];if(!value)throw new Error('Missing '+kind+' content: '+id);return value;}
function period(f:Fact,zh=false):string {
  const fmt=(s:string)=>new Intl.DateTimeFormat(zh?'zh-CN':'en-SG',{year:'numeric',month:'short',timeZone:'UTC'}).format(new Date(s+'-01T00:00:00Z'));
  if(f.start&&f.end)return fmt(f.start)+' – '+fmt(f.end);
  if(f.start)return (zh?'始于 ':'From ')+fmt(f.start);
  if(f.end)return (zh?'截至 ':'Until ')+fmt(f.end);
  return '';
}
export function parseContent(filePath:string):SiteContent {
  const root=path.dirname(filePath);
  const p=readJson<Profile>(filePath), en=readJson<Locale>(path.join(root,'en.json')), zh=readJson<Locale>(path.join(root,'zh.json'));
  const skills=(l:Locale)=>Object.entries(p.skillGroups).map(([id,items])=>requireValue(l.skillLabels,id,'skill label')+': '+items.join(', '));
  return {
    about:{name:p.name,company:p.company,role:en.about.role,role_zh:zh.about.role,location:en.about.location,location_zh:zh.about.location,tagline:en.about.tagline,tagline_zh:zh.about.tagline,bio:en.about.bio,bio_zh:zh.about.bio,focus:en.about.focus,focus_zh:zh.about.focus,technologies:p.technologies,technologies_zh:p.technologies},
    contact:{...p.contact,phone:''},
    resume:{experience:p.experience.map(f=>{const a=requireValue(en.experience,f.id,'English experience'),b=requireValue(zh.experience,f.id,'Chinese experience');return {company:f.company,role:a.role,role_zh:b.role,period:period(f),period_zh:period(f,true),bullets:a.bullets,bullets_zh:b.bullets};}),
    education:p.education.map(f=>({institution:f.institution,period:period(f),period_zh:period(f,true),degree:requireValue(en.education,f.id,'English education').degree,degree_zh:requireValue(zh.education,f.id,'Chinese education').degree})),
    skills:{technical:skills(en),technical_zh:skills(zh),certifications:p.certifications,languages:en.languages,languages_zh:zh.languages}},
    projects:p.projects.map(f=>({...f,description:requireValue(en.projects,f.id,'English project').description,description_zh:requireValue(zh.projects,f.id,'Chinese project').description})),
    blog:p.blog.map(f=>{const a=en.blog[f.slug],b=zh.blog[f.slug];if(!a&&!b)throw new Error('Missing blog title: '+f.slug);return {...f,title:(a||b).title,title_zh:(b||a).title,summary:(a||b).summary,summary_zh:(b||a).summary,hasBody:['.md','.en.md','.zh.md'].some(ext=>fs.existsSync(path.join(getBlogDir(),f.slug+ext)))};})
  };
}
export function getContentPath():string {return path.join(process.cwd(),'..','..','content','profile.json');}
export function getBlogDir():string {return path.join(process.cwd(),'..','..','content','blog');}
