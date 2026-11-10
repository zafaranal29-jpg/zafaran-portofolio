/* =====================================================================
   SITE DATA — one place to edit content.
   ---------------------------------------------------------------------
   Every screen (home sections, catalogues, career, contact, linktree)
   reads from `S` below. `projects.ts` and `certificates.ts` keep the
   original bilingual content; `catalog.ts` normalizes it into the flat,
   language-aware shapes used by the UI.
   ===================================================================== */

import {
  BRAND_NAME,
  OWNER_NAME,
  LEGAL_NAME,
  OWNER_ALIAS,
  JOB_TITLE,
  HEADLINE,
  YEARS_OF_EXPERIENCE,
  CLIENTS_SATISFIED,
    CONTACT_EMAIL,
  BUSINESS_EMAIL,
  WHATSAPP_NUMBER,
  SOCIAL_LINKS,
  GITHUB_USERNAME,
  WAKATIME_USERNAME,
  TIMEZONE,
  TIMEZONE_LABEL,
  RESUME,
  COMPANY,
  PORTRAIT_IMAGE,
} from '../config/Identity';
import { rawProjects } from './projects';
import { PROJECTS_ZH } from './projectsZh';
import { rawCertificates } from './certificates';
import { CERTIFICATE_DESCRIPTIONS } from './certificatesExtra';
import { CERT_GROUPS, FEATURED_CERTS, MERGED_CERT_GROUPS } from './certGroups';
import { galleryLabel } from './galleryLabels';
import type { IconName } from '../lib/utils';

export type Language = 'en' | 'id' | 'zh';
export type LocalizedText = { en: string; id: string; [key: string]: string | undefined };

/**
 * How many testimonials are visible on the homepage *before* the rail is
 * scrolled. It is also the JSON-LD `reviewCount`: Google's review-snippet
 * policy requires every rated item to be visible on the page, so this number
 * and the slice in the homepage section must stay the same value — hence one
 * exported constant instead of two literals.
 */
export const HOME_REVIEW_COUNT = 6;

/* ---------------------------------------------------------------------
   Raw project types (as authored in projects.ts)
   --------------------------------------------------------------------- */

export type ProjectCategory =
  | 'AI & Automation'
  | 'Web App'
  | 'Business System'
  | 'E-Commerce'
  | 'Landing Page'
  | 'Template'
  | 'Creative';

export interface RawProject {
  title: LocalizedText;
  category: ProjectCategory;
  description: LocalizedText;
  urlDirect?: string;
  srcImage: string;
  images?: string[];
  tags?: { en: string[]; id: string[]; zh?: string[] };
  /** Tech names (was: icon components in the old frontend). */
  icons: string[];
  best?: boolean;
}

/* ---------------------------------------------------------------------
   Normalized types used by the UI
   --------------------------------------------------------------------- */

export interface GalleryItem {
  src: string;
  caption: LocalizedText;
}

export interface Project {
  id: string;
  title: LocalizedText;
  year: string;
  role: LocalizedText;
  desc: LocalizedText;
  about?: LocalizedText;
  tags: LocalizedText[];
  /** Flat list, language independent (tech names). */
  skills: string[];
  url?: string;
  thumb: string;
  gallery: GalleryItem[];
  category: ProjectCategory;
  featured: boolean;
}

export interface Cert {
  id: string;
  name: string;
  issuer: LocalizedText;
  date: string;
  url?: string;
  img: string;
  secondary?: { src: string; label: LocalizedText };
  tags: LocalizedText[];
  desc: LocalizedText;
  skills: string[];
  academic: boolean;
  featured: boolean;
  /** Issuer can be checked online (verification link or official body). */
  verified: boolean;
  /** Number of underlying credentials — >1 for merged quiz bundles. */
  count: number;
  /** Extra detail rows of a merged entry (topic → date). */
  details?: { label: string; date: string }[];
  /** Short kind label used on the card badge ("Competition", "Course", …). */
  kind: LocalizedText;
}

export interface CareerItem {
  period: LocalizedText;
  role: LocalizedText;
  org: string;
  location: LocalizedText;
  desc: LocalizedText;
  website?: string;
  logo: string;
  points: LocalizedText[];
  /**
   * Machine-readable dates. `period` is what a visitor reads; these two are
   * what the timeline is SORTED by, so the list can never drift out of
   * chronological order when an entry is edited or inserted.
   * `end: null` marks an ongoing role.
   */
  start: string;
  end: string | null;
}

export interface LinkItem {
  label: LocalizedText;
  note: LocalizedText;
  url: string;
  icon: IconName;
  featured?: boolean;
}

/**
 * A destination shown as a round icon in the link-hub's social row.
 *
 * This used to be derived by scraping `links` for matching icon names, which
 * meant a listed-but-unmatched icon (`linkedin`) vanished silently and every
 * social had to be duplicated as a full row too. Driving the row from its own
 * list makes one entry = one button, with no hidden cross-references.
 */
export interface SocialLink {
  icon: IconName;
  label: LocalizedText;
  url: string;
  /** `false` for in-site routes so the icon row respects the router. */
  external: boolean;
}

export interface Service {
  /** Stable anchor/key: `#pricing-<slug>`. */
  slug: string;
  title: LocalizedText;
  desc: LocalizedText;
  /** Outcome-focused line: the benefits a client feels, not the tech used. */
  meta: LocalizedText;
  /** Who this service is for — lets a visitor recognise themselves. */
  fitsFor: LocalizedText;
  /** Starting price in IDR integer for currency conversion. */
  amountIDR?: number;
  /** Optional recurring period suffix (e.g. / mo). */
  periodSuffix?: LocalizedText;
  /**
   * Starting price label. Mirrors IARTY's published packages; deliberately a
   * string (not a number) so "Sesuai lingkup" can sit beside real figures.
   */
  from: LocalizedText;
}

/**
 * A real client quote, collected on iarty.biz.id. Only testimonials that have
 * a photo and a named business are listed: an unattributed quote is worse than
 * none, and the `img` is what makes the card feel like a person.
 */
export interface Testimonial {
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
  /** Public path, e.g. /img/testimonials/kedai-nagata.webp */
  img: string;
}

export interface Step {
  title: LocalizedText;
  desc: LocalizedText;
}

export interface Faq {
  q: LocalizedText;
  a: LocalizedText;
}

export interface LinktreeHub {
  label: LocalizedText;
  domain: string;
  href: string;
  image: string;
}

export type CatalogItem = Project | Cert;

/* ---------------------------------------------------------------------
   Helpers
   --------------------------------------------------------------------- */

/**
 * Maximum slug length. Applies to project ids, which are public URLs
 * (`/projects/<id>`) since the case-study pages shipped, so this is a budget
 * for readability in search results as much as for the filesystem.
 */
const SLUG_MAX = 60;

/**
 * Slugify, then truncate at a WORD boundary if the budget is exceeded.
 *
 * A blind `.slice(0, 60)` cuts mid-word, which would produce ids like
 * `a-realtime-public-transport-tracker-i-built-for-greater-jaka`. Cutting on
 * the last `-` before the budget keeps the tail a whole word instead. The hard
 * slice remains as a fallback for the degenerate case of one 60+ character
 * word with no separator at all.
 *
 * NOTE: no current title reaches the budget (longest is 53), so this changes
 * nothing today. It is a guard, not a migration — it exists because these ids
 * became public URLs (`/projects/<id>`) with the case-study pages, and a
 * longer title added later must not silently produce a mid-word URL.
 */
const slug = (s: string): string => {
  const full = s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (full.length <= SLUG_MAX) return full;

  const cut = full.slice(0, SLUG_MAX);
  const boundary = cut.lastIndexOf('-');
  // `boundary > 0` rejects a slug that is one unbroken word, and also a hyphen
  // at position 0 (leading hyphens were already stripped above).
  return (boundary > 0 ? cut.slice(0, boundary) : cut).replace(/-+$/, '');
};

const toAbsoluteAssetPath = (src: string): string =>
  src.startsWith('/') || /^[a-z]+:\/\//i.test(src) ? src : `/${src}`;

/** Split "Model - Subtitle" into the two halves. */
const splitTitle = (title: string): { name: string; subtitle?: string } => {
  const m = title.match(/^(.+?)\s+-\s+(.+)$/);
  if (!m) return { name: title };
  return { name: m[1].trim(), subtitle: m[2].trim() };
};

/** Tidy file names: `seameo-qitep-in-science-pkl-taufiiqul-hakim` → "Seameo Qitep…" */
const prettyFileName = (src: string): string =>
  (src.split('/').pop() ?? src)
    .replace(/\.\w+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Tech names → categories used by the "role" line on cards. Keeps the card
 * subtitle factual without inventing marketing copy per project.
 */
const roleFor = (p: RawProject): LocalizedText => {
  const primary = p.icons[0] ?? 'Web';
  const extra = p.icons.slice(1, 3);
  const stack = [primary, ...extra].join(' · ');
  const kind =
    p.category === 'Creative'
      ? { en: 'Creative build', id: 'Karya kreatif', zh: '创意开发' }
      : p.category === 'Template'
        ? { en: 'Template', id: 'Template', zh: '网站模板' }
        : p.category === 'Landing Page'
          ? { en: 'Landing page', id: 'Landing page', zh: '品牌落地页' }
          : p.category === 'E-Commerce'
            ? { en: 'E-commerce', id: 'E-commerce', zh: '独立电商' }
            : p.category === 'Business System'
              ? { en: 'Business system', id: 'Sistem bisnis', zh: '企业系统' }
              : p.category === 'AI & Automation'
                ? { en: 'AI & automation', id: 'AI & otomatisasi', zh: 'AI与自动化' }
                : { en: 'Web app', id: 'Aplikasi web', zh: 'Web 应用' };
  return { en: `${kind.en} · ${stack}`, id: `${kind.id} · ${stack}`, zh: `${kind.zh} · ${stack}` };
};

/**
 * Preferred order for the homepage's flagship grid.
 *
 * ⚠️ CURRENTLY INERT. These are short labels, but `Project.id` is a slug of the
 * full title (`jakarta-transit-live-public-transport-tracking`), so every
 * `indexOf` below returns -1 and the sort degenerates to the authoring order
 * in `projects.ts`. That means the homepage's "flagship" grid has never been
 * ranked. Fixing it means replacing these with the real slugs — a visible
 * content change, so it is left for a deliberate decision rather than bundled
 * in silently.
 */
const BEST_ORDER = [
  'jakarta-transit',
  'iarty-ecosystem',
  'ai-marketplace',
  'zantova-app',
  'whatsapp-automation',
];

/* ---------------------------------------------------------------------
   Normalize projects
   --------------------------------------------------------------------- */

const projects: Project[] = rawProjects.map((p) => {
  const thumb = toAbsoluteAssetPath(p.srcImage);
  const images = (p.images ?? []).map(toAbsoluteAssetPath);
  const gallery: GalleryItem[] = (images.length ? images : [thumb]).map((src) => ({
    src,
    caption: { en: galleryLabel(src, 'en'), id: galleryLabel(src, 'id'), zh: galleryLabel(src, 'zh') },
  }));
  const zhData = PROJECTS_ZH[p.title.en];
  return {
    id: slug(p.title.en),
    title: { en: p.title.en, id: p.title.id, zh: zhData?.title ?? p.title.zh ?? p.title.en },
    year: '2025',
    role: roleFor(p),
    desc: { en: p.description.en, id: p.description.id, zh: zhData?.desc ?? p.description.zh ?? p.description.en },
    tags: (p.tags?.en ?? []).map((t, k) => ({
      en: t,
      id: p.tags?.id?.[k] ?? t,
      zh: zhData?.tags?.[k] ?? p.tags?.zh?.[k] ?? t,
    })),
    skills: p.icons,
    url: p.urlDirect,
    thumb,
    gallery,
    category: p.category,
    featured: p.best === true,
  };
});

// Order the homepage's flagship grid: the few best-known builds first.
const featured = projects
  .filter((p) => p.featured)
  .toSorted((a, b) => {
    const ai = BEST_ORDER.indexOf(a.id);
    const bi = BEST_ORDER.indexOf(b.id);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

/* ---------------------------------------------------------------------
   Normalize certificates
   --------------------------------------------------------------------- */

/** Most specific issuer first; the first match wins. */
const ISSUER_RULES: Array<[RegExp, string]> = [
  [/BNSP/i, 'BNSP'],
  [/SEAMEO|SEAQIS/i, 'SEAMEO QITEP in Science'],
  [/HMJTI POLIJE/i, 'HMJTI Politeknik Negeri Jember'],
  [/PENS|Elektronika Negeri Surabaya/i, 'Politeknik Elektronika Negeri Surabaya'],
  [/GDG|Google Developer Groups/i, 'Google Developer Groups'],
  [/HMIF UPN/i, 'HMIF UPN "Veteran" East Java'],
  [/freeCodeCamp/i, 'freeCodeCamp'],
  [/Dicoding/i, 'Dicoding Indonesia'],
  [/Dilesin/i, 'Dilesin.id'],
  [/GEMA Foundation/i, 'GEMA Foundation'],
  [/Future Entrepreneur Summit/i, 'Future Entrepreneur Summit'],
  [/W3Docs/i, 'W3Docs'],
  [/LKS SMK/i, 'LKS SMK (Skills Competition)'],
  [/Airofest|Airnology/i, 'Universitas Airlangga'],
];

const issuerFor = (title: string, tags: string[], subtitle?: string): string =>
  ISSUER_RULES.find(([re]) => re.test(title))?.[1] ??
  tags.find((t) => /[A-Z]{2,}/.test(t) && !/Development|Score|Quiz|Basic/i.test(t)) ??
  subtitle ??
  BRAND_NAME;

/**
 * Which kind of credential is this? Drives the card badge.
 * Derived from the group taxonomy (source of truth) with a title fallback for
 * any certificate that is not grouped yet.
 */
const kindFor = (id: string, title: string, merged: boolean): LocalizedText => {
  if (merged) return { en: 'Quiz bundle', id: 'Paket kuis', zh: '小测题库合辑' };
  const group = CERT_GROUPS.find((g) => g.ids.includes(id));
  switch (group?.id) {
    case 'competition':
      return { en: 'Competition', id: 'Kompetisi', zh: '竞赛奖项' };
    case 'national':
      return /internship|praktik kerja/i.test(title)
        ? { en: 'Internship', id: 'Magang', zh: '企业实习' }
        : { en: 'National certification', id: 'Sertifikasi nasional', zh: '国家职业资质' };
    case 'course':
      return { en: 'Course', id: 'Kursus', zh: '专业课程' };
    case 'language':
      return { en: 'Language & soft skills', id: 'Bahasa & soft skill', zh: '语言与软技能' };
    case 'event':
      return /webinar/i.test(title) ? { en: 'Webinar', id: 'Webinar', zh: '线上研讨会' } : { en: 'Event', id: 'Event', zh: '技术会议/活动' };
    default:
      return /competition|champion|lks|airofest/i.test(title)
        ? { en: 'Competition', id: 'Kompetisi', zh: '竞赛奖项' }
        : { en: 'Certificate', id: 'Sertifikat', zh: '资格证书' };
  }
};

/** Issuers whose certificate pages can be opened and re-checked by anyone. */
const VERIFIABLE_ISSUERS = new Set([
  'freeCodeCamp',
  'Dicoding Indonesia',
  'W3Docs',
  'Dilesin.id',
  'BNSP',
  'SEAMEO QITEP in Science',
]);

const baseCerts: Cert[] = rawCertificates.map((c) => {
  const { name, subtitle } = splitTitle(c.title);
  const tags = c.tags ?? [];
  const id = slug(c.title);
  const issuerName = issuerFor(c.title, tags, subtitle);
  return {
    id,
    name,
    issuer: { en: issuerName, id: issuerName },
    date: c.published,
    url: c.urlDirect,
    img: toAbsoluteAssetPath(c.srcImage),
    secondary: c.srcImageSecondary
      ? {
          src: toAbsoluteAssetPath(c.srcImageSecondary),
          label: { en: c.secondaryLabel ?? 'Result sheet', id: c.secondaryLabel ?? 'Lembar hasil', zh: c.secondaryLabel ? c.secondaryLabel : '评分明细表' },
        }
      : undefined,
    tags: tags.map((t) => ({ en: t, id: t })),
    desc: {
      en:
        CERTIFICATE_DESCRIPTIONS[c.title]?.en ??
        `${name}${subtitle ? ' — ' + subtitle : ''}. Issued ${c.published}. ${tags.length ? 'Covers: ' + tags.join(', ') + '.' : ''}`,
      id:
        CERTIFICATE_DESCRIPTIONS[c.title]?.id ??
        `${name}${subtitle ? ' — ' + subtitle : ''}. Diterbitkan ${c.published}. ${tags.length ? 'Mencakup: ' + tags.join(', ') + '.' : ''}`,
      zh:
        CERTIFICATE_DESCRIPTIONS[c.title]?.zh ??
        `${name}${subtitle ? ' — ' + subtitle : ''}。颁发于 ${c.published}。${tags.length ? '涵盖：' + tags.join(', ') + '。' : ''}`,
    },
    skills: tags.length ? tags : [prettyFileName(c.srcImage)],
    academic: c.thisAcademic,
    featured: c.best === true,
    verified: Boolean(c.urlDirect) || VERIFIABLE_ISSUERS.has(issuerName),
    count: 1,
    kind: kindFor(id, c.title, false),
  };
});

const byId = new Map(baseCerts.map((c) => [c.id, c]));

/** Collapse repeated quiz completions into one card ("W3Docs — 6 quizzes"). */
const mergedCerts: Cert[] = MERGED_CERT_GROUPS.map((g): Cert | null => {
  const members = g.ids.map((id) => byId.get(id)).filter((c): c is Cert => Boolean(c));
  if (!members.length) return null;
  const topics = members.map((m) => ({ label: m.name.replace(/^W3Docs — /, ''), date: m.date }));
  const dates = members.map((m) => m.date);
  const first = members[0];
  const merged: Cert = {
    ...first,
    id: g.id,
    name: g.name,
    date: dates[0],
    url: undefined,
    img: first.img,
    secondary: undefined,
    tags: topics.map((t) => ({ en: t.label, id: t.label })),
    skills: topics.map((t) => t.label),
    count: members.length,
    details: topics,
    kind: kindFor(g.id, g.name, true),
    desc: {
      en: `Six separate W3Docs skill quizzes, each passed with a perfect score (100/100) covering HTML5, CSS3, JavaScript, PHP, TypeScript, and React. Grouped here because they test the same fundamentals — the individual certificates are still available in the detail view.`,
      id: `Enam kuis keterampilan W3Docs terpisah, semuanya lulus dengan skor sempurna (100/100) mencakup HTML5, CSS3, JavaScript, PHP, TypeScript, dan React. Digabung di sini karena menguji dasar yang sama — sertifikat aslinya tetap tersedia di tampilan detail.`,
      zh: `六项独立的 W3Docs 核心技能测验，均以 100/100 满分成绩通过，涵盖 HTML5、CSS3、JavaScript、PHP、TypeScript 与 React。在此处合并归集以便快速浏览，各独立证书依然可在详情弹窗中逐一查验。`,
    },
  };
  return merged;
}).filter((c): c is Cert => Boolean(c));

/** Final catalogue order: original order, with each merged bundle in place of its first member. */
const mergedByMember = new Map<string, Cert>();
mergedCerts.forEach((m) => {
  const group = MERGED_CERT_GROUPS.find((g) => g.id === m.id);
  group?.ids.forEach((id) => mergedByMember.set(id, m));
});
const certs: Cert[] = (() => {
  const out: Cert[] = [];
  for (const c of baseCerts) {
    const bundle = mergedByMember.get(c.id);
    if (bundle) {
      if (!out.includes(bundle)) out.push(bundle);
      continue;
    }
    out.push(c);
  }
  return out;
})();

/** Flagship certificates, in the curated order defined in certGroups.ts. */
const featuredCerts: Cert[] = (() => {
  const picked = FEATURED_CERTS.map((id) => certs.find((c) => c.id === id)).filter((c): c is Cert => Boolean(c));
  // Anything explicitly marked `best` but not in the curated list follows.
  const extra = certs.filter((c) => c.featured && !picked.includes(c));
  return [...picked, ...extra];
})();

/* ---------------------------------------------------------------------
   Career (ported from the previous frontend, trimmed with real highlights)
   --------------------------------------------------------------------- */

/**
 * Career entries, newest first.
 *
 * `period` is the label; `start`/`end` are the sort key. Sorting happens here
 * (not in the page) so the homepage, the Career page and any résumé view share
 * one order and can never disagree.
 *
 * Rule: ongoing roles (`end: null`) sort by start date like everything else,
 * because they are all still running. That keeps the most recently started
 * work at the top, which is what a visitor scanning the timeline expects.
 */
const careerRaw: CareerItem[] = [
  {
    period: { en: '1 periode', id: '1 periode', zh: '1 periode' },
    start: '2024-10',
    end: null,
    role: { en: 'Sekretaris Departemen PSDM', id: 'Sekretaris Departemen PSDM', zh: 'Sekretaris Departemen PSDM' },
    org: 'Badan Eksekutif Mahasiswa',
    location: { en: 'Bekasi, Indonesia', id: 'Bekasi, Indonesia', zh: 'Bekasi, Indonesia' },
    logo: '',
    desc: {
      en: 'Selain aktif di bidang akademik, saya juga terlibat dalam organisasi kemahasiswaan. Menjabat sebagai Sekretaris Departemen PSDM di BEM, mengelola administrasi, dokumentasi, dan koordinasi program pengembangan anggota dengan teliti dan tepat waktu.',
      id: 'Selain aktif di bidang akademik, saya juga terlibat dalam organisasi kemahasiswaan. Menjabat sebagai Sekretaris Departemen PSDM di BEM, mengelola administrasi, dokumentasi, dan koordinasi program pengembangan anggota dengan teliti dan tepat waktu.',
      zh: 'Selain aktif di bidang akademik, saya juga terlibat dalam organisasi kemahasiswaan. Menjabat sebagai Sekretaris Departemen PSDM di BEM, mengelola administrasi, dokumentasi, dan koordinasi program pengembangan anggota dengan teliti dan tepat waktu.',
    },
    points: [
      { en: 'Mengelola administrasi, dokumentasi, dan koordinasi program pengembangan anggota.', id: 'Mengelola administrasi, dokumentasi, dan koordinasi program pengembangan anggota.', zh: 'Mengelola administrasi, dokumentasi, dan koordinasi program pengembangan anggota.' },
      { en: 'Dipercaya sebagai Ketua Pelaksana seminar sekaligus lomba seni, memimpin tim kepanitiaan 45 orang.', id: 'Dipercaya sebagai Ketua Pelaksana seminar sekaligus lomba seni, memimpin tim kepanitiaan 45 orang.', zh: 'Dipercaya sebagai Ketua Pelaksana seminar sekaligus lomba seni, memimpin tim kepanitiaan 45 orang.' },
      { en: 'Menyusun konsep dan anggaran, serta memastikan seluruh rangkaian acara berjalan lancar hingga evaluasi.', id: 'Menyusun konsep dan anggaran, serta memastikan seluruh rangkaian acara berjalan lancar hingga evaluasi.', zh: 'Menyusun konsep dan anggaran, serta memastikan seluruh rangkaian acara berjalan lancar hingga evaluasi.' },
    ],
  },
  {
    period: { en: '2024 — Sekarang', id: '2024 — Sekarang', zh: '2024 — Sekarang' },
    start: '2024-08',
    end: null,
    role: { en: 'Mahasiswa Teknik Informatika', id: 'Mahasiswa Teknik Informatika', zh: 'Mahasiswa Teknik Informatika' },
    org: 'Universitas Esa Unggul',
    location: { en: 'Jakarta, Indonesia', id: 'Jakarta, Indonesia', zh: 'Jakarta, Indonesia' },
    logo: '',
    desc: {
      en: 'Mahasiswa Teknik Informatika, Fakultas Ilmu Komputer — saat ini semester 5. Fokus mendalami struktur data, algoritma, dan rekayasa perangkat lunak modern.',
      id: 'Mahasiswa Teknik Informatika, Fakultas Ilmu Komputer — saat ini semester 5. Fokus mendalami struktur data, algoritma, dan rekayasa perangkat lunak modern.',
      zh: 'Mahasiswa Teknik Informatika, Fakultas Ilmu Komputer — saat ini semester 5. Fokus mendalami struktur data, algoritma, dan rekayasa perangkat lunak modern.',
    },
    points: [
      { en: 'Fokus mendalami struktur data, algoritma, dan rekayasa perangkat lunak modern.', id: 'Fokus mendalami struktur data, algoritma, dan rekayasa perangkat lunak modern.', zh: 'Fokus mendalami struktur data, algoritma, dan rekayasa perangkat lunak modern.' },
      { en: 'Aktif mengasah kemampuan lewat tugas kuliah, organisasi, dan lomba.', id: 'Aktif mengasah kemampuan lewat tugas kuliah, organisasi, dan lomba.', zh: 'Aktif mengasah kemampuan lewat tugas kuliah, organisasi, dan lomba.' },
    ],
  },
  {
    period: { en: '2021 — 2024', id: '2021 — 2024', zh: '2021 — 2024' },
    start: '2021-07',
    end: '2024-06',
    role: { en: 'Siswa — IPA / MIPA', id: 'Siswa — IPA / MIPA', zh: 'Siswa — IPA / MIPA' },
    org: 'SMA',
    location: { en: 'Indonesia', id: 'Indonesia', zh: 'Indonesia' },
    logo: '',
    desc: {
      en: 'Jurusan IPA. Membangun fondasi logika dan pemecahan masalah analitis yang menjadi dasar dalam belajar pemrograman.',
      id: 'Jurusan IPA. Membangun fondasi logika dan pemecahan masalah analitis yang menjadi dasar dalam belajar pemrograman.',
      zh: 'Jurusan IPA. Membangun fondasi logika dan pemecahan masalah analitis yang menjadi dasar dalam belajar pemrograman.',
    },
    points: [
      { en: 'Membangun fondasi logika dan pemecahan masalah analitis.', id: 'Membangun fondasi logika dan pemecahan masalah analitis.', zh: 'Membangun fondasi logika dan pemecahan masalah analitis.' },
    ],
  },
];

const career: CareerItem[] = careerRaw.toSorted((a, b) => b.start.localeCompare(a.start));

/* ---------------------------------------------------------------------
   The site object
   --------------------------------------------------------------------- */

export interface SiteConfig {
  name: string;
  alias: string;
  /** Public display name — "FIQTOR". */
  owner: string;
  /** Legal name. Only surfaced in the About section and structured data. */
  legalName: string;
  role: string;
  headline: string;
  years: number;
  /** Satisfied clients. Rendered as `100+` on the hero. */
  clients: number;
  email: string;
  businessEmail: string;
  wa: string;
  github: string;
  wakatime: string;
  tz: string;
  tzLabel: string;
  portrait: string;
  resume: typeof RESUME;
  company: typeof COMPANY;
  social: typeof SOCIAL_LINKS;
  stack: string[];
  services: Service[];
  /** Real client quotes (photo + business name only). */
  testimonials: Testimonial[];
  process: Step[];
  faq: Faq[];
  /** Rotating words under the hero title. */
  headlineRotator: Record<Language, string[]>;
  projects: Project[];
  /** Flagship projects for the homepage grid. */
  featuredProjects: Project[];
  certs: Cert[];
  /** Certificate grouping for the certificate page. */
  certGroups: CertGroup[];
  /** Flagship certificates, in curated order (certificate page default view). */
  certsFeatured: Cert[];
  /** Featured certificates for the homepage. */
  featuredCerts: Cert[];
  career: CareerItem[];
  links: LinkItem[];
  socialLinks: SocialLink[];
  hubs: LinktreeHub[];
  /**
   * Form options are bilingual like the rest of the site: an Indonesian
   * visitor must not be offered "Other" / "Flexible" in an English-only chip.
   * The English value is used as the stable key, the active language is used
   * as the label that gets sent to the owner.
   */
  contactTypes: LocalizedText[];
  /** Budget bands bracketing the published service floors (1,2–1,8jt). */
  budgets: LocalizedText[];
  timelines: LocalizedText[];
  /** One honest line under the price table: starting points, not fixed quotes. */
  budgetNote: LocalizedText;
}

export interface CertGroup {
  id: string;
  label: LocalizedText;
  desc: LocalizedText;
  /** Certificate ids (slug of the raw title) that belong to this group. */
  ids: string[];
}

export const S: SiteConfig = {
  name: BRAND_NAME,
  alias: OWNER_ALIAS,
  owner: OWNER_NAME,
  legalName: LEGAL_NAME,
  role: JOB_TITLE,
  headline: HEADLINE,
  years: YEARS_OF_EXPERIENCE,
  clients: CLIENTS_SATISFIED,
  email: CONTACT_EMAIL,
  businessEmail: BUSINESS_EMAIL,
  wa: WHATSAPP_NUMBER,
  github: GITHUB_USERNAME,
  wakatime: WAKATIME_USERNAME,
  tz: TIMEZONE,
  tzLabel: TIMEZONE_LABEL,
  portrait: PORTRAIT_IMAGE,
  resume: RESUME,
  company: COMPANY,
  social: SOCIAL_LINKS,

  stack: [
    'PHP',
    'Laravel',
    'MySQL',
    'PostgreSQL',
    'JavaScript',
    'Tailwind CSS',
    'Git',
    'VS Code',
    'Android Studio',
  ],

  services: [],

  process: [
    {
      title: { en: 'Talk', id: 'Ngobrol', zh: '沟通' },
      desc: {
        en: 'Tell me the idea and the goal. We turn it into clear, written requirements.',
        id: 'Ceritakan ide dan tujuannya. Kita ubah menjadi kebutuhan yang jelas dan tertulis.',
        zh: '倾听您的构想与业务目标，将其转化为清晰明确的文档化需求。',
      },
    },
    {
      title: { en: 'Plan', id: 'Rencana', zh: '规划' },
      desc: {
        en: 'Scope, timeline, and budget are agreed before a single line is written.',
        id: 'Ruang lingkup, waktu, dan biaya disepakati sebelum satu baris kode ditulis.',
        zh: '在写下第一行代码前，共同敲定交付范围、开发周期与透明预算。',
      },
    },
    {
      title: { en: 'Build', id: 'Bangun', zh: '开发' },
      desc: {
        en: 'Work happens in visible increments — you can review progress and leave feedback.',
        id: 'Pengerjaan bertahap dan terlihat — Anda bisa meninjau progres dan memberi masukan.',
        zh: '采用可见的敏捷递增方式迭代开发，您可以实时查验阶段性成果并反馈。',
      },
    },
    {
      title: { en: 'Ship', id: 'Rilis', zh: '上线' },
      desc: {
        en: 'Production deployment, domain setup, analytics, and handoff so you own the code.',
        id: 'Deploy produksi, setup domain, analitik, dan serah terima sehingga kode sepenuhnya milik Anda.',
        zh: '生产环境部署、域名绑定、数据分析集成与完整源码无保留交付。',
      },
    },
  ],

  /**
   * The FAQ rendered by `<FaqList />` and the source of the page's
   * `FAQPage` structured data (see `src/config/Seo.ts`).
   *
   * SINGLE SOURCE OF TRUTH: the first entry is the "who is this" answer that
   * both `/` and `/contact` publish, and every entry below it is rendered on
   * `/contact`. `Seo.ts` filters this list down to the questions a given route
   * actually shows, so the schema can never describe an answer a visitor (or
   * a Google reviewer) cannot see — an FAQPage rich result requires exactly
   * that. Add a question here and it appears in the UI *and* the schema.
   */
  faq: [
    {
      q: { en: 'Siapa Zafaran?', id: 'Siapa Zafaran?', zh: 'Siapa Zafaran?' },
      a: {
        en: 'Zafaran adalah mahasiswa Teknik Informatika di Universitas Esa Unggul sekaligus web developer yang fokus pada UI/UX design, frontend, dan backend development.',
        id: 'Zafaran adalah mahasiswa Teknik Informatika di Universitas Esa Unggul sekaligus web developer yang fokus pada UI/UX design, frontend, dan backend development.',
        zh: 'Zafaran adalah mahasiswa Teknik Informatika di Universitas Esa Unggul sekaligus web developer yang fokus pada UI/UX design, frontend, dan backend development.',
      },
    },
    {
      q: { en: 'Apa saja yang bisa dikerjakan?', id: 'Apa saja yang bisa dikerjakan?', zh: 'Apa saja yang bisa dikerjakan?' },
      a: {
        en: 'Aplikasi web, landing page, desain antarmuka (UI/UX), pengembangan frontend & backend, serta sistem berbasis web seperti kasir atau manajemen data.',
        id: 'Aplikasi web, landing page, desain antarmuka (UI/UX), pengembangan frontend & backend, serta sistem berbasis web seperti kasir atau manajemen data.',
        zh: 'Aplikasi web, landing page, desain antarmuka (UI/UX), pengembangan frontend & backend, serta sistem berbasis web seperti kasir atau manajemen data.',
      },
    },
    {
      q: { en: 'Teknologi apa yang digunakan?', id: 'Teknologi apa yang digunakan?', zh: 'Teknologi apa yang digunakan?' },
      a: {
        en: 'Terutama PHP dengan Laravel, MySQL / PostgreSQL, HTML, CSS (Tailwind), dan JavaScript — dipilih sesuai kebutuhan tiap proyek.',
        id: 'Terutama PHP dengan Laravel, MySQL / PostgreSQL, HTML, CSS (Tailwind), dan JavaScript — dipilih sesuai kebutuhan tiap proyek.',
        zh: 'Terutama PHP dengan Laravel, MySQL / PostgreSQL, HTML, CSS (Tailwind), dan JavaScript — dipilih sesuai kebutuhan tiap proyek.',
      },
    },
    {
      q: { en: 'Bagaimana cara memulai kerja sama?', id: 'Bagaimana cara memulai kerja sama?', zh: 'Bagaimana cara memulai kerja sama?' },
      a: {
        en: 'Kirim pesan lewat WhatsApp atau email berisi ringkasan kebutuhan, lalu kita diskusikan ruang lingkup dan detailnya.',
        id: 'Kirim pesan lewat WhatsApp atau email berisi ringkasan kebutuhan, lalu kita diskusikan ruang lingkup dan detailnya.',
        zh: 'Kirim pesan lewat WhatsApp atau email berisi ringkasan kebutuhan, lalu kita diskusikan ruang lingkup dan detailnya.',
      },
    },
    {
      q: { en: 'Berapa lama pengerjaannya?', id: 'Berapa lama pengerjaannya?', zh: 'Berapa lama pengerjaannya?' },
      a: {
        en: 'Tergantung ruang lingkup proyek. Detail timeline disepakati di awal sebelum pengerjaan dimulai.',
        id: 'Tergantung ruang lingkup proyek. Detail timeline disepakati di awal sebelum pengerjaan dimulai.',
        zh: 'Tergantung ruang lingkup proyek. Detail timeline disepakati di awal sebelum pengerjaan dimulai.',
      },
    },
  ],

  /**
   * Real client quotes from iarty.biz.id, ordered so the homepage shows the
   * strongest six first. Photos live in /public/img/testimonials (WebP).
   */
  testimonials: [],

  headlineRotator: {
    en: ['UI/UX design', 'frontend', 'backend', 'aplikasi web'],
    id: ['desain UI/UX', 'frontend', 'backend', 'aplikasi web'],
    zh: ['UI/UX design', 'frontend', 'backend', 'aplikasi web'],
  },

  projects,
  featuredProjects: featured,
  certs,
  certGroups: CERT_GROUPS,
  certsFeatured: featuredCerts,
  featuredCerts: featuredCerts.filter((c) => c.featured).slice(0, 4),
  career,

  /*
   * Link-hub rows. Everything here is rendered as a full-width row with a
   * label and a note, so every entry has to earn its vertical space.
   *
   * Deliberately NOT in this list:
   *  - `Portfolio` (`/`) — a linktree that links to the page you are already
   *    on is dead weight; the row was previously `featured`, so it also drew
   *    a "Start here" badge pointing at the current URL.
   *  - IARTY / IARTY AI — already promoted to the three brand tiles above
   *    (`hubs`), where they read better and are reachable in one tap.
   *  - WhatsApp / Instagram / TikTok / GitHub — already in the round icon
   *    row (`soc`); repeating them as rows put the same five destinations on
   *    the page twice.
   * The icon row and the brand tiles are the compact "+2" home for those, so
   * the list stays reserved for destinations that appear nowhere else.
   */
  links: [
    { label: { en: 'Portofolio', id: 'Portofolio', zh: 'Portofolio' }, note: { en: 'Halaman utama & latar belakang', id: 'Halaman utama & latar belakang', zh: 'Halaman utama & latar belakang' }, url: '/', icon: 'web', featured: true },
    { label: { en: 'Proyek', id: 'Proyek', zh: 'Proyek' }, note: { en: 'Aplikasi web yang sudah dibuat', id: 'Aplikasi web yang sudah dibuat', zh: 'Aplikasi web yang sudah dibuat' }, url: '/projects', icon: 'folder' },
    { label: { en: 'Hubungi saya', id: 'Hubungi saya', zh: 'Hubungi saya' }, note: { en: 'Pertanyaan atau sekadar menyapa', id: 'Pertanyaan atau sekadar menyapa', zh: 'Pertanyaan atau sekadar menyapa' }, url: '/contact', icon: 'mail' },
  ],

  /*
   * The round icon row. This is now the ONLY place socials are rendered, so
   * the list below it does not repeat them. Ordered by how likely a visitor
   * is to want it: messaging first, then places to follow, then code.
   * `linkedin` was in the old static list but had no matching `links` row, so
   * it was silently dropped and never appeared at all.
   * No `mail` entry: "Contact me" is the featured row in `links`, and putting
   * it here too would show the same destination twice on one screen.
   */
  socialLinks: [
    { icon: 'whatsapp', label: { en: 'WhatsApp', id: 'WhatsApp', zh: 'WhatsApp' }, url: 'https://wa.me/62881025379822', external: true },
    { icon: 'instagram', label: { en: 'Instagram', id: 'Instagram', zh: 'Instagram' }, url: 'https://www.instagram.com/zafaranhz/', external: true },
    { icon: 'mail', label: { en: 'Email', id: 'Email', zh: 'Email' }, url: 'mailto:zafaranal29@gmail.com', external: true },
  ],

  hubs: [],

  contactTypes: [
    { en: 'Pengembangan Web', id: 'Pengembangan Web', zh: 'Pengembangan Web' },
    { en: 'UI/UX Design', id: 'UI/UX Design', zh: 'UI/UX Design' },
    { en: 'Frontend', id: 'Frontend', zh: 'Frontend' },
    { en: 'Backend', id: 'Backend', zh: 'Backend' },
    { en: 'Lainnya', id: 'Lainnya', zh: 'Lainnya' },
  ],
  /*
   * Budget bands mirror the published price ladder (Landing Page 800rb · Business
   * Site 1,5jt · Modular System 3,5jt).
   */
  budgets: [
    { en: '< Rp 1jt', id: '< Rp 1jt', zh: '< Rp 100万' },
    { en: 'Rp 1jt – 3jt', id: 'Rp 1jt – 3jt', zh: 'Rp 100万 – 300万' },
    { en: 'Rp 3,5jt – 7jt', id: 'Rp 3,5jt – 7jt', zh: 'Rp 350万 – 700万' },
    { en: '> Rp 7jt', id: '> Rp 7jt', zh: '> Rp 700万' },
    { en: 'Not sure yet', id: 'Belum tahu', zh: '暂不确定' },
  ],
  timelines: [
    { en: 'ASAP', id: 'Secepatnya', zh: '越快越好' },
    { en: '2 – 4 weeks', id: '2 – 4 minggu', zh: '2 – 4 周' },
    { en: '1 – 2 months', id: '1 – 2 bulan', zh: '1 – 2 个月' },
    { en: 'Flexible', id: 'Fleksibel', zh: '时间灵活' },
  ],
  budgetNote: {
    en: 'Prices are starting points, not fixed quotes — the final figure follows your scope. Tell me your budget and I will say honestly whether it fits.',
    id: 'Harga di atas adalah titik awal, bukan harga mati — angka akhirnya mengikuti lingkup pekerjaan. Sebutkan budget Anda dan saya akan bilang jujur apakah masuk atau tidak.',
    zh: '上述价格为初始起步参考价，最终报价取决于具体项目范围。请告诉我您的预算预期，我将坦诚评估可行性。',
  },
};


/* ---------------------------------------------------------------------
   WhatsApp deep links
   --------------------------------------------------------------------- */

/**
 * Build a `wa.me` link with the first message already typed.
 *
 * An empty chat box is the biggest drop-off on a "Chat on WhatsApp" button:
 * the visitor has to decide how to start. Pre-filling the opening line — and
 * naming the service they clicked from — turns the click into a sent message.
 *
 * `topic` is the service title (or any short label) shown to the owner, so a
 * reply can be answered with the right context from the first second.
 */
export const waLink = (lang: Language, topic?: string): string => {
  const head =
    lang === 'zh'
      ? `你好 ${S.name}，我想咨询一个项目合作`
      : lang === 'id'
      ? `Halo ${S.name}, saya mau diskusi proyek`
      : `Hi ${S.name}, I'd like to discuss a project`;
  const body = topic
    ? lang === 'zh'
      ? `${head} — ${topic}。我的具体需求如下：`
      : lang === 'id'
      ? `${head} — ${topic}. Kira-kira begini kebutuhannya:`
      : `${head} — ${topic}. Here is what I have in mind:`
    : lang === 'zh'
      ? `${head}。我的具体需求如下：`
      : lang === 'id'
      ? `${head}. Kira-kira begini kebutuhannya:`
      : `${head}. Here is what I have in mind:`;
  return `https://wa.me/${S.wa}?text=${encodeURIComponent(body)}`;
};
