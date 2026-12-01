import { createContext, useContext, useState, useLayoutEffect, type ReactNode } from 'react';

export type Lang = 'en' | 'zh';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
});

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem('lang');
    if (stored === 'en' || stored === 'zh') return stored;
  } catch {
    /* private mode or blocked storage */
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const next = readStoredLang();
    document.documentElement.lang = next;
    setLangState(next);
    setReady(true);
  }, []);

  useLayoutEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    document.documentElement.classList.add('lang-ready');
  }, [ready, lang]);

  const setLang = (l: Lang) => {
    try {
      localStorage.setItem('lang', l);
    } catch {
      /* private mode or blocked storage */
    }
    document.documentElement.lang = l;
    setLangState(l);
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

// ── Static UI translations ──────────────────────────────────────────────────

export const t = {
  en: {
    nav: {
      about: 'About',
      resume: 'Resume',
      projects: 'Projects',
      blog: 'Blog',
      contact: 'Contact',
    },
    about: {
      greeting: "Hi, I'm",
      cta_resume: 'View Resume',
      cta_contact: 'Contact',
      section_focus: 'Focus Areas',
      section_tech: 'Technologies',
    },
    resume: {
      title: 'Resume',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      technical: 'Technical',
      certifications: 'Certifications',
      languages: 'Languages',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Public repositories I can link to.',
      github: 'View on GitHub',
      proprietary: 'Proprietary · Not public',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Writing on DevOps, Linux, and infrastructure engineering.',
      read_full: 'Read full article',
      back_to_blog: 'Back to Blog',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Open to junior Cloud, Infrastructure and DevOps roles in Singapore.',
      cta: 'Send an Email',
      email: 'Email',
      phone: 'Phone',
    },
  },
  zh: {
    nav: {
      about: '关于我',
      resume: '简历',
      projects: '项目',
      blog: '博客',
      contact: '联系',
    },
    about: {
      greeting: '嗨，我是',
      cta_resume: '查看简历',
      cta_contact: '联系我',
      section_focus: '专注领域',
      section_tech: '技术栈',
    },
    resume: {
      title: '简历',
      experience: '工作经历',
      education: '教育背景',
      skills: '技能',
      technical: '技术技能',
      certifications: '认证',
      languages: '语言能力',
    },
    projects: {
      title: '项目',
      subtitle: '可以公开查看的代码仓库。',
      github: '在 GitHub 查看',
      proprietary: '保密项目 · 不公开',
    },
    blog: {
      title: '博客',
      subtitle: '关于 DevOps、Linux 和基础设施工程的技术文章。',
      read_full: '阅读全文',
      back_to_blog: '返回博客',
    },
    contact: {
      title: '联系我',
      subtitle: '正在寻找新加坡的初级云、基础设施与 DevOps 岗位。',
      cta: '发送邮件',
      email: '邮箱',
      phone: '电话',
    },
  },
} as const;
