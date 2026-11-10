import { S, waLink } from '../data/site';
import { FilterGallery, PageHeader } from '../components/FilterGallery';
import { useReveal } from '../hooks/useReveal';
import { useLanguage } from '../lib/catalog';

export default function Projects() {
  const ref = useReveal();
  const { lang } = useLanguage();
  const t = (en: string, id: string, zh?: string) => (lang === 'zh' ? zh || en : lang === 'en' ? en : id);

  return (
    <div ref={ref}>
      <PageHeader
        crumb={t('Projects', 'Proyek', '项目')}
        title={t('Selected work.', 'Karya pilihan.', '精选项目成果。')}
        lead={t(
                  `Projects I've worked on — ${S.projects.length} so far, each with screenshots and the reasoning behind it.`,
                  `Kumpulan proyek yang sudah saya kerjakan — ${S.projects.length} karya sejauh ini, lengkap dengan cuplikan dan alasan di baliknya.`,
                  `Kumpulan proyek yang sudah saya kerjakan — ${S.projects.length} karya sejauh ini, lengkap dengan cuplikan dan alasan di baliknya.`,
                )}
      >
        {/* Most visitors land here from search. Without this the page is a
            dead end: they read the work and leave. */}
        <p className="ph-cta rv">
          <a className="cta-ghost" href={waLink(lang)} target="_blank" rel="noopener">
            {t('Not sure where to start? Ask.', 'Bingung mulai dari mana? Tanya saja.', '不知道从何开始？欢迎随时咨询。')}
            <span className="sr"> {t('(opens WhatsApp)', '(membuka WhatsApp)', '(打开 WhatsApp)')}</span>
          </a>
        </p>
      </PageHeader>
      <FilterGallery list={S.projects} kind="project" />
    </div>
  );
}
