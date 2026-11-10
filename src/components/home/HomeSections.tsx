import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { S, waLink } from '../../data/site';
import { isFinePointer, isReducedMotion } from '../../lib/utils';
import { CountUp, InteractiveTitle, useReveal } from '../../hooks/useReveal';
import { ProjectCard } from '../Cards';
import { useLanguage } from '../../lib/catalog';
import { SkillLogo } from '../SkillLogo';
import { FaqList } from '../FaqList';
import { ProcessSteps } from '../ProcessSteps';

/* ---------- Marquee: speed follows scroll ---------- */
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    const mq = ref.current;
    if (!mq || isReducedMotion()) return;
    let mx = 0;
    let dir = -1;
    let vel = 0;
    let lastY = scrollY;
    let raf = 0;
    let paused = false;
    const onScroll = () => {
      const d = scrollY - lastY;
      lastY = scrollY;
      vel = Math.max(-40, Math.min(40, d));
      if (d) dir = d > 0 ? -1 : 1;
    };
    addEventListener('scroll', onScroll, { passive: true });
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (paused) return;
      vel *= 0.92;
      mx += dir * (0.7 + Math.abs(vel) * 0.35);
      const w = mq.scrollWidth / 2;
      if (mx <= -w) mx += w;
      if (mx > 0) mx -= w;
      mq.style.transform = `translate3d(${mx}px,0,0)`;
    };
    const io = new IntersectionObserver(
      ([en]) => {
        paused = !en.isIntersecting;
        lastY = scrollY;
      },
      { rootMargin: '120px' },
    );
    io.observe(mq);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="strip" aria-label={lang === 'zh' ? '技术栈' : lang === 'en' ? 'Tech stack' : 'Teknologi'}>
      <div className="mq" ref={ref}>
        {S.stack.map((t) => (
          <span key={t}>
            <SkillLogo tech={t} />
            {t}
          </span>
        ))}
        {S.stack.map((t) => (
          <span key={'b' + t} aria-hidden="true">
            <SkillLogo tech={t} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Section wrapper ---------- */
function Section({ id, kick, title, children }: { id: string; kick: string; title: string; children: React.ReactNode }) {
  return (
    <section className="sec" id={id}>
      <div className="kick rv">{kick}</div>
      <InteractiveTitle text={title} className="sec-title" />
      {children}
    </section>
  );
}

/* ---------- Skill cloud: flees the cursor, click = ripple ---------- */
function Cloud() {
  const ref = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);
  const { lang } = useLanguage();

  useEffect(() => {
    const cloud = ref.current;
    if (!cloud || !isFinePointer() || isReducedMotion()) return;
    const btns = Array.from(cloud.querySelectorAll<HTMLElement>('button'));
    const onMove = (e: PointerEvent) => {
      btns.forEach((b) => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy);
        const R = 130;
        if (d < R && d > 0) {
          const f = (1 - d / R) * 26;
          b.style.setProperty('--tx', ((-dx / d) * f).toFixed(1) + 'px');
          b.style.setProperty('--ty', ((-dy / d) * f).toFixed(1) + 'px');
        } else {
          b.style.setProperty('--tx', '0px');
          b.style.setProperty('--ty', '0px');
        }
      });
    };
    const onLeave = () =>
      btns.forEach((b) => {
        b.style.setProperty('--tx', '0px');
        b.style.setProperty('--ty', '0px');
      });
    cloud.addEventListener('pointermove', onMove);
    cloud.addEventListener('pointerleave', onLeave);
    return () => {
      cloud.removeEventListener('pointermove', onMove);
      cloud.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const onClick = (e: React.MouseEvent) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const id = ++idRef.current;
    setRipples((list) => [...list, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples((list) => list.filter((x) => x.id !== id)), 800);
    b.classList.add('pop');
    setTimeout(() => b.classList.remove('pop'), 500);
  };

  return (
    <div className="cloud rv" id="cloud" aria-label={lang === 'zh' ? '技术栈' : lang === 'en' ? 'Tech stack' : 'Teknologi'} ref={ref} onClick={onClick}>
      <p className="cloud-hint">{lang === 'zh' ? '悬停在技能上' : lang === 'en' ? 'Hover a skill' : 'Dekatkan kursor ke skill'}</p>
      {S.stack.map((t) => (
        <button type="button" key={t}>
          <SkillLogo tech={t} />
          {t}
        </button>
      ))}
      {ripples.map((r) => (
        <i className="rp" key={r.id} style={{ left: r.x, top: r.y }} />
      ))}
    </div>
  );
}

/* ---------- Key facts (AEO / GEO) ---------- */
export function KeyFacts() {
  const { lang } = useLanguage();
  const t = (en: string, id: string) => (lang === 'id' ? id : en);
  const facts = [
    { k: t('Who', 'Siapa'), v: `${S.name} — ${S.role}, ${t('Informatics Engineering student.', 'mahasiswa Teknik Informatika.')}` },
    { k: t('Based in', 'Berbasis di'), v: 'Bekasi, Indonesia · GMT+7 (WIB)' },
    { k: t('Education', 'Pendidikan'), v: t('Universitas Esa Unggul — Informatics Engineering (semester 5)', 'Universitas Esa Unggul — Teknik Informatika (semester 5)') },
    { k: t('Builds', 'Membangun'), v: t('Web apps, landing pages, UI/UX design, frontend & backend', 'Aplikasi web, landing page, desain UI/UX, frontend & backend') },
    { k: t('Stack', 'Teknologi'), v: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · Tailwind CSS' },
    { k: t('Contact', 'Kontak'), v: `${S.email} · WhatsApp` },
  ];
  return (
    <div className="kfacts rv" aria-label={t('Key facts', 'Fakta singkat')}>
      <h3>{t('Key facts', 'Fakta singkat')}</h3>
      <dl>
        {facts.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- Home page sections ---------- */
export function HomeSections() {
  const rootRef = useReveal();
  const { lang } = useLanguage();
  const t = (en: string, id: string, zh?: string) => (lang === 'zh' ? zh || en : lang === 'en' ? en : id);
  const shownProjects = S.featuredProjects;

  return (
    <div ref={rootRef}>
      <Marquee />

      <Section
        id="projects"
        kick={t('Projects', 'Proyek', '项目')}
        title={t('Built and shipped, not just designed.', 'Dibangun dan dirilis, bukan sekadar dirancang.', '已构建并交付，而非仅停留在设计。')}
      >
        <div className="pg">
          {shownProjects.map((p, i) => {
            const fullIndex = S.projects.findIndex((x) => x.id === p.id);
            return <ProjectCard key={p.id} p={p} i={fullIndex} big={i === 0} />;
          })}
        </div>
        <p className="rv" style={{ marginTop: '1.5rem' }}>
          <Link className="btn2" to="/projects">
            {t(`All ${S.projects.length} projects`, `Semua ${S.projects.length} proyek`, `全部 ${S.projects.length} 个项目`)} →
          </Link>
        </p>
      </Section>

      <Section
        id="about"
        kick={t('About', 'Tentang', '关于')}
        title={t('A student who also builds for the web.', 'Mahasiswa yang juga membangun web.', '既编码又经营的工程师。')}
      >
        <div className="ab">
          <div>
            <p className="big rv">
              {t('I go by ', 'Nama panggilan saya ', '')}
              <b>{S.name}</b>
              {t(". I'm an ", '. Saya mahasiswa ', '')}
              <b>{t('Informatics Engineering student at Universitas Esa Unggul', 'Teknik Informatika di Universitas Esa Unggul', '')}</b>
              {t(' (semester 5) and a web developer focused on UI/UX design, frontend, and backend development. I design comfortable interfaces, build them with clean code, and connect them to reliable systems.', ' (semester 5) sekaligus web developer yang fokus pada UI/UX design, frontend, dan backend development. Saya merancang antarmuka yang nyaman dipakai, membangunnya dengan kode yang bersih, dan menghubungkannya ke sistem yang andal.', '')}
            </p>
            <p className="about-aka rv">
              {t('Outside class, I stay active in student organizations and competitions. My motivation is simple: building technology that genuinely helps people.', 'Di luar perkuliahan, saya aktif di organisasi kemahasiswaan dan lomba. Motivasi saya sederhana: membuat teknologi yang benar-benar membantu orang lain.', '')}
            </p>
            <Link className="btn2 rv" to="/career" style={{ display: 'inline-block', marginTop: '1.4rem' }}>
              {t('See the career timeline', 'Lihat perjalanan karier', '查看职业时间线')} →
            </Link>
            <div className="nums">
              <div className="num rv">
                <b>
                  <CountUp value={S.projects.length} />
                </b>
                <small>{t('Projects', 'Proyek', '项目')}</small>
              </div>
              <div className="num rv">
                <b>
                  <CountUp value={2} />
                </b>
                <small>{t('Years', 'Tahun belajar', '年')}</small>
              </div>
              <div className="num rv">
                <b>
                  <CountUp value={5} />
                </b>
                <small>{t('Semester', 'Semester', '学期')}</small>
              </div>
            </div>
          </div>
          <div className="roles">
            <div className="role rv">
              <h4>{t('Web Developer & UI/UX Designer', 'Web Developer & UI/UX Designer', 'Web 开发者 & UI/UX 设计师')}</h4>
              <p>{t('Web apps, landing pages, interface design, and web-based systems — built from idea to deploy.', 'Aplikasi web, landing page, desain antarmuka, dan sistem berbasis web — dikerjakan dari ide sampai deploy.', '')}</p>
            </div>
            <div className="role rv">
              <h4>{t('Informatics Engineering Student', 'Mahasiswa Teknik Informatika', '计算机科学学生')}</h4>
              <p>{t('Universitas Esa Unggul — constantly sharpening skills through coursework, organizations, and competitions.', 'Universitas Esa Unggul — aktif mengasah kemampuan lewat tugas kuliah, organisasi, dan lomba.', '')}</p>
            </div>
          </div>
        </div>
        <KeyFacts />
        <Cloud />
      </Section>

      <Section
        id="how"
        kick={t('How it works', 'Cara kerjanya', '合作流程')}
        title={t('From first message to live.', 'Dari chat pertama sampai online.', '从第一条消息到上线。')}
      >
        <ProcessSteps />
        <div className="home-faq">
          <h3 className="rv">{t('Common questions.', 'Pertanyaan umum.', '常见问题。')}</h3>
          <FaqList limit={4} compact />
          <p className="rv">
            <Link className="btn2" to="/contact">
              {t('All questions & the contact form', 'Semua pertanyaan & form kontak', '全部问题与联系表单')} →
            </Link>
          </p>
        </div>
      </Section>

      <section className="cta-s" id="contact">
        <div className="big">
          <InteractiveTitle text={t('Got a project?', 'Punya proyek?', '有项目吗?')} as="span" />
          <InteractiveTitle text={t("Let's build it.", 'Kita bangun.', '一起实现.')} as="span" className="o" />
        </div>
        <div className="cta-row rv">
          <a className="cta" href={waLink(lang)} target="_blank" rel="noopener">
            {t('Chat on WhatsApp', 'Chat WhatsApp', '通过 WhatsApp 联系')}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            <span className="sr"> {t('(new tab)', '(tab baru)', '（新标签）')}</span>
          </a>
          <span className="cta-alt">
            <a href={`mailto:${S.email}`} data-no-transition>
              {t('Email', 'Email', '邮件')}
            </a>
            <Link to="/contact">{t('Contact form', 'Form kontak', '联系表单')}</Link>
          </span>
        </div>
      </section>
    </div>
  );
}