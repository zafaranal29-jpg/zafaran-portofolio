import { useState } from 'react';
import { Link } from 'react-router-dom';
import { S, waLink } from '../data/site';
import { useLocalClock } from '../hooks/useReveal';
import { useLanguage } from '../lib/catalog';
import { Brand } from './Logo';

export function Footer() {
  const clock = useLocalClock(S.tz, S.tzLabel);
  const [year] = useState(() => new Date().getFullYear());
  const { lang } = useLanguage();
  const t = (en: string, id: string, zh?: string) => (lang === 'zh' ? zh || en : lang === 'en' ? en : id);

  return (
    <footer className="ft">
      <div>
        <Link className="brand" to="/">
          <Brand size={28} mark />
        </Link>
        <p>{t(`${S.role} — web developer and Informatics Engineering student from Indonesia.`, `${S.role} — web developer dan mahasiswa Teknik Informatika dari Indonesia.`, '')}</p>
        <div className="ft-dl">
          <span>CV</span>
          <a href={S.resume.creativeId} target="_blank" rel="noopener" download="CV_M_Hafidz_Al_Zafaran.pdf">
            {t('Download PDF', 'Unduh PDF', '下载 PDF')}
          </a>
        </div>
      </div>
      <nav aria-label="Menu footer">
        <h2>{t('Menu', 'Menu')}</h2>
        <Link to="/">{t('Home', 'Beranda')}</Link>
        <Link to="/projects">{t('Projects', 'Proyek')}</Link>
        <Link to="/career">{t('Career', 'Karier')}</Link>
        <Link to="/contact">{t('Contact', 'Kontak')}</Link>
      </nav>
      <nav aria-label="Media sosial">
        <h2>{t('Social', 'Sosial')}</h2>
        <a href={waLink(lang)} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <a href={S.social.instagram} target="_blank" rel="noopener">
          Instagram
        </a>
        <a href={`mailto:${S.email}`}>Email</a>
      </nav>
      <div className="copy">
        <span>
          {t(`© ${year} ${S.name}. All rights reserved.`, `© ${year} ${S.name}. Hak cipta dilindungi.`, '')}
        </span>
        <span className="clk">
          <i />
          <span>{clock}</span>
        </span>
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {t('Back to top ↑', 'Kembali ke atas ↑', '')}
        </a>
      </div>
    </footer>
  );
}