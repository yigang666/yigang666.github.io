import profile from '../../../content/profile.json';
import { useLang } from '../lib/i18n';

export default function Footer() {
  const { lang } = useLang();
  const { email, github, linkedin } = profile.contact;
  const linkClass = 'text-[#a0a0a0] hover:text-white text-sm transition-colors break-all';
  return (
    <footer id="contact" className="border-t border-[#1a1a1a] mt-16 scroll-mt-20 print:hidden">
      <div className="max-w-3xl mx-auto px-8 py-10">
        <h2 className="text-xs font-semibold text-[#919191] uppercase tracking-widest mb-4">{lang === 'zh' ? '联系我' : 'Contact'}</h2>
        <p className="text-[#a0a0a0] text-sm mb-5">{lang === 'zh' ? '欢迎交流新加坡的基础设施、云平台与 DevOps 岗位机会。' : 'Open to infrastructure, cloud and DevOps opportunities in Singapore.'}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={`mailto:${email}`} className={linkClass}>{email}</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
          <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
        </div>
        <p className="text-[#919191] text-xs mt-8">© 2026 Yigang Li</p>
      </div>
    </footer>
  );
}
