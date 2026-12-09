import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import {zip} from '@site/src/components/Configurator/zip';
import styles from './presskit.module.css';

const CREDIT = 'ELVIRA, Slovak University of Technology in Bratislava, elvira.digital';

const NAMES = [
  {use: 'Project', en: 'ELVIRA', sk: 'ELVIRA', note: 'Always in capitals.'},
  {use: 'Catalog server', en: 'EvilFlowersCatalog', sk: 'EvilFlowersCatalog', note: 'The server ELVIRA is built on.'},
  {use: 'University', en: 'Slovak University of Technology in Bratislava', sk: 'Slovenská technická univerzita v Bratislave'},
  {use: 'Faculty', en: 'Faculty of Informatics and Information Technologies', sk: 'Fakulta informatiky a informačných technológií'},
  {use: 'Short form', en: 'FIIT STU', sk: 'FIIT STU'},
  {use: 'Website', en: 'elvira.digital', sk: 'elvira.digital'},
  {use: 'Source code', en: 'github.com/EvilFlowersCatalog', sk: 'github.com/EvilFlowersCatalog'},
];

const LOGOS = [
  {file: 'elvira-wordmark', title: 'Wordmark', note: 'For white and light backgrounds.', plate: 'light'},
  {file: 'elvira-wordmark-red', title: 'Wordmark in red', note: 'For white backgrounds, where a red logo fits better.', plate: 'light'},
  {file: 'elvira-wordmark-white', title: 'Wordmark in white', note: 'For photos, red and dark backgrounds.', plate: 'dark'},
  {file: 'elvira-icon', title: 'Icon', note: 'For app icons, avatars and small spaces.', plate: 'light', square: true},
];

// The same values as the tokens in src/css/custom.css. Change both together.
const COLOURS = [
  {name: 'STU red', hex: '#a80331', token: '--e-accent', use: 'Accent: links, rules, the icon.'},
  {name: 'Ink', hex: '#1e1b1a', token: '--e-ink', use: 'Text and the wordmark.'},
  {name: 'Muted', hex: '#625a55', token: '--e-muted', use: 'Secondary text.'},
  {name: 'Rule', hex: '#e5dfdb', token: '--e-rule', use: 'Lines and borders.'},
  {name: 'Wash', hex: '#f6f4f3', token: '--e-wash', use: 'Panels and code blocks.'},
  {name: 'Paper', hex: '#ffffff', token: '--e-paper', use: 'Background.'},
];

const COLOURS_DARK = [
  {name: 'Red, dark mode', hex: '#ec7a94', token: '--e-accent', use: 'Accent on dark backgrounds.'},
  {name: 'Ink, dark mode', hex: '#ece7e4', token: '--e-ink', use: 'Text on dark backgrounds.'},
  {name: 'Paper, dark mode', hex: '#151313', token: '--e-paper', use: 'Dark background.'},
];

const FONTS = [
  {
    name: 'Literata',
    use: 'Headings and the wordmark. The wordmark is weight 650 with 4 % letter spacing.',
    url: 'https://fonts.google.com/specimen/Literata',
    className: 'display',
    sample: 'An open-source digital library',
  },
  {
    name: 'IBM Plex Sans',
    use: 'Body text and the interface, weights 400 to 600.',
    url: 'https://fonts.google.com/specimen/IBM+Plex+Sans',
    className: 'text',
    sample: 'Catalog, reader, lending and search',
  },
  {
    name: 'IBM Plex Mono',
    use: 'Code and catalog record fields.',
    url: 'https://fonts.google.com/specimen/IBM+Plex+Mono',
    className: 'mono',
    sample: 'OPDS 2.0 · Readium LCP',
  },
];

const BOOK = 'Book page: Rewilding European Landscapes (Springer, CC BY-NC).';

const SHOTS = [
  {
    src: '/presskit/screenshots/home-last-added.jpg',
    caption: 'The portal home page with the latest additions.',
    alt: 'The ELVIRA portal: a row of recently added Baudelaire editions with their covers',
  },
  {
    src: '/presskit/screenshots/search-inside-books.jpg',
    caption: 'Search finds passages inside the books and links to the page.',
    alt: 'Search results for “large carnivores”, with matching passages and page numbers from three books',
  },
  {
    src: '/presskit/screenshots/reader-correspondances-1857.jpg',
    caption: 'A scanned 1857 edition of Les Fleurs du mal in the reader.',
    alt: 'The reader showing the poem Correspondances from the first edition of Les Fleurs du mal, with page thumbnails',
  },
  {
    src: '/img/viewer-preview.jpg',
    caption: `The reader with a highlight and the notes panel. ${BOOK}`,
    alt: 'The reader with a highlighted passage about European wolf populations and the notes panel',
  },
  {
    src: '/img/assistant-preview.jpg',
    caption: `The AI assistant beside the reader, with numbered sources. ${BOOK}`,
    alt: 'The assistant beside the reader, answering a question about wolves with numbered sources',
  },
];

const TEXTS = [
  {
    title: 'One sentence',
    lang: 'en',
    text: 'ELVIRA is an open-source digital library for research and academia, developed at the Slovak University of Technology in Bratislava.',
  },
  {
    title: 'Paragraph',
    lang: 'en',
    text:
      'ELVIRA is an open-source digital library for research and academia. An institution runs it on its own servers and gets a catalog of its publications, a reader that opens them in the browser, e-book lending, search inside the full text of every book, and an AI assistant that answers from the library’s own collection. It is built on open standards: catalogs are published as OPDS feeds and protected titles are lent with Readium LCP, so readers can also use the e-reader apps they already have. ELVIRA is developed at the Slovak University of Technology in Bratislava, mostly at its Faculty of Informatics and Information Technologies. The university has used it as its digital library since 2020, and the Catholic University in Ružomberok has run its own instance since 2024. The source code is published under the MIT and BSD-3-Clause licenses at github.com/EvilFlowersCatalog.',
  },
  {
    title: 'Jedna veta',
    lang: 'sk',
    text: 'ELVIRA je open-source digitálna knižnica pre výskum a akademické prostredie, vyvíjaná na Slovenskej technickej univerzite v Bratislave.',
  },
  {
    title: 'Odsek',
    lang: 'sk',
    text:
      'ELVIRA je open-source digitálna knižnica pre výskum a akademické prostredie. Inštitúcia ju prevádzkuje na vlastných serveroch a získa katalóg svojich publikácií, čítačku, ktorá ich otvára priamo v prehliadači, požičiavanie e-kníh, vyhľadávanie v plnom texte každej knihy a AI asistenta, ktorý odpovedá z fondu knižnice. Stavia na otvorených štandardoch: katalógy zverejňuje ako OPDS a chránené tituly požičiava cez Readium LCP, takže čitatelia môžu používať aj čítacie aplikácie, ktoré už majú. ELVIRA vzniká na Slovenskej technickej univerzite v Bratislave, najmä na jej Fakulte informatiky a informačných technológií. Univerzita ju používa ako svoju digitálnu knižnicu od roku 2020, Katolícka univerzita v Ružomberku prevádzkuje vlastnú inštaláciu od roku 2024. Zdrojový kód je zverejnený pod licenciami MIT a BSD-3-Clause na github.com/EvilFlowersCatalog.',
  },
];

const STU_LINKS = [
  {label: 'Logos of STU and its faculties', href: 'https://www.stuba.sk/sk/verejnost-a-media/media/graficky-manual-stu/logo-univerzity/fakult'},
  {label: 'FIIT logo, all versions', href: 'https://www.stuba.sk/sk/verejnost-a-media/media/graficky-manual-stu/logo-univerzity/fakult/logo-fiit'},
  {label: 'STU graphic manual', href: 'https://www.stuba.sk/sk/verejnost-a-media/media/graficky-manual-stu'},
  {label: 'Rules for using the STU logo (PDF, Slovak)', href: 'https://www.stuba.sk/dokumenty/docs/stu/uradna_tabula/Zasady_pouzivania_loga_STU.pdf'},
];

/** Files in the zip: every logo, every screenshot, and a README with the texts and colours. */
const KIT_FILES = [
  ...LOGOS.flatMap((l) => [`/presskit/${l.file}.svg`, `/presskit/${l.file}.png`].map((src) => ({src, name: `logo/${src.split('/').pop()}`}))),
  ...SHOTS.map((s) => ({src: s.src, name: `screenshots/${s.src.split('/').pop()}`})),
];

function readme() {
  const lines = [
    'ELVIRA press kit',
    '================',
    '',
    'https://elvira.digital/presskit',
    '',
    'License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)',
    `Credit: ${CREDIT}`,
    '',
    'Not covered by the license: the logos of STU, FIIT and other universities,',
    'and book covers and pages visible in the screenshots, which belong to their',
    'rights holders.',
    `${BOOK}`,
    '',
    'Texts',
    '-----',
    ...TEXTS.flatMap((t) => ['', `${t.title} (${t.lang})`, '', t.text]),
    '',
    'Colours',
    '-------',
    '',
    ...[...COLOURS, ...COLOURS_DARK].map((c) => `${c.hex}  ${c.name}: ${c.use}`),
    '',
    'Fonts',
    '-----',
    '',
    ...FONTS.map((f) => `${f.name}: ${f.use} ${f.url}`),
    '',
  ];
  return lines.join('\n');
}

function useCopy() {
  const [copied, setCopied] = useState(null);
  const copy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
    } catch {
      // Clipboard blocked: the value stays on the page to select by hand.
    }
  };
  return [copied, copy];
}

function DownloadKit() {
  const base = useBaseUrl('/');
  const [state, setState] = useState('idle');
  const download = async () => {
    setState('busy');
    try {
      const files = await Promise.all(
        KIT_FILES.map(async (f) => {
          const res = await fetch(base + f.src.replace(/^\//, ''));
          if (!res.ok) throw new Error(`${f.src}: ${res.status}`);
          return {name: `elvira-presskit/${f.name}`, bytes: new Uint8Array(await res.arrayBuffer())};
        }),
      );
      const blob = zip([
        {name: 'elvira-presskit/'},
        {name: 'elvira-presskit/logo/'},
        {name: 'elvira-presskit/screenshots/'},
        {name: 'elvira-presskit/README.txt', text: readme()},
        ...files,
      ]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'elvira-presskit.zip';
      a.click();
      // Revoking at once can cancel the download in some browsers.
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setState('idle');
    } catch {
      setState('error');
    }
  };
  return (
    <>
      <button type="button" className={styles.primary} onClick={download} disabled={state === 'busy'}>
        {state === 'busy' ? 'Packing…' : 'Download the whole kit (.zip)'}
      </button>
      {state === 'error' && (
        <span className={styles.error}>The download failed. The files below can be saved one by one.</span>
      )}
    </>
  );
}

function Logo({logo}) {
  const svg = useBaseUrl(`/presskit/${logo.file}.svg`);
  const png = useBaseUrl(`/presskit/${logo.file}.png`);
  return (
    <figure className={styles.logoCard}>
      <div className={clsx(styles.plate, logo.plate === 'dark' && styles.plateDark)}>
        <img src={svg} alt={logo.title} className={logo.square ? styles.square : styles.wordmark} />
      </div>
      <figcaption>
        <strong>{logo.title}</strong>
        <span className="e-muted">{logo.note}</span>
        <span className={styles.files}>
          <a href={svg} download>
            SVG
          </a>
          <a href={png} download>
            PNG
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

function Swatches({colours, copied, copy}) {
  return (
    <ul className={styles.swatches}>
      {colours.map((c) => (
        <li key={c.name + c.hex}>
          <span className={styles.chip} style={{background: c.hex}} />
          <strong>{c.name}</strong>
          <button
            type="button"
            className={styles.hex}
            onClick={() => copy(c.name, c.hex)}
            aria-label={`Copy ${c.hex}`}>
            {copied === c.name ? 'Copied' : c.hex}
          </button>
          <span className="e-muted">{c.use}</span>
        </li>
      ))}
    </ul>
  );
}

function Shot({shot}) {
  const src = useBaseUrl(shot.src);
  return (
    <figure className={styles.shot}>
      <a href={src} download>
        <img src={src} alt={shot.alt} loading="lazy" />
      </a>
      <figcaption>
        {shot.caption}{' '}
        <a href={src} download>
          Download
        </a>
      </figcaption>
    </figure>
  );
}

export default function Presskit() {
  const [copied, copy] = useCopy();
  return (
    <Layout
      title="Press kit"
      description="ELVIRA logos, colours, fonts, screenshots and descriptions, free to use with credit.">
      <main className="e-page">
        <header className={styles.head}>
          <h1>Press kit</h1>
          <p className="e-lede e-measure">
            Logos, colours, fonts, screenshots and ready-made descriptions of
            ELVIRA for articles, slides and posters. Everything is free to use
            with credit; see <a href="#license">License</a>.
          </p>
          <p className={styles.actions}>
            <DownloadKit />
            <Link to="/about#contact">Contact the team</Link>
          </p>
        </header>

        <section className={styles.section}>
          <Heading as="h2" id="names">
            Names
          </Heading>
          <table className={styles.names}>
            <thead>
              <tr>
                <th>Use</th>
                <th>English</th>
                <th>Slovak</th>
              </tr>
            </thead>
            <tbody>
              {NAMES.map((n) => (
                <tr key={n.use}>
                  <td className="e-muted">{n.use}</td>
                  <td>
                    {n.en}
                    {n.note && <span className={styles.note}>{n.note}</span>}
                  </td>
                  <td lang="sk">{n.sk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="logo">
            Logo
          </Heading>
          <p className="e-measure">
            The logo is the word ELVIRA set in Literata. The letters are outlined
            in the files, so they look the same without the font installed.
            The icon is the E on STU red.
          </p>
          <div className={styles.logos}>
            {LOGOS.map((l) => (
              <Logo key={l.file} logo={l} />
            ))}
          </div>
          <ul className={styles.rules}>
            <li>Leave clear space around the logo at least as wide as the E.</li>
            <li>Use one of the three colours above. Do not stretch, outline or shadow the logo.</li>
            <li>Do not retype the word in another font, or add other words to the logo.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="colors">
            Colours
          </Heading>
          <p className="e-measure">
            The accent is the red of the Slovak University of Technology. Click
            a value to copy it.
          </p>
          <Swatches colours={COLOURS} copied={copied} copy={copy} />
          <h3 className={styles.sub}>Dark mode</h3>
          <Swatches colours={COLOURS_DARK} copied={copied} copy={copy} />
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="fonts">
            Fonts
          </Heading>
          <p className="e-measure">
            All three are free under the SIL Open Font License.
          </p>
          <ul className={styles.fonts}>
            {FONTS.map((f) => (
              <li key={f.name}>
                <p className={clsx(styles.sample, styles[f.className])}>{f.sample}</p>
                <p>
                  <a href={f.url}>{f.name}</a>
                  <span className="e-muted">. {f.use}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="screenshots">
            Screenshots
          </Heading>
          <p className="e-measure">
            From a demo library of public-domain books and open-access titles.
          </p>
          <div className={styles.shots}>
            {SHOTS.map((s) => (
              <Shot key={s.src} shot={s} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="texts">
            Texts
          </Heading>
          <p className="e-measure">
            Copy them as they are, or shorten them.
          </p>
          <div className={styles.texts}>
            {TEXTS.map((t) => (
              <div key={t.title} lang={t.lang} className={styles.blurb}>
                <div className={styles.textHead}>
                  <strong>{t.title}</strong>
                  <button type="button" className={styles.copy} onClick={() => copy(t.title, t.text)}>
                    {copied === t.title ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="university-logos">
            University logos
          </Heading>
          <p className="e-measure">
            The logos of the Slovak University of Technology and its faculties
            belong to the university and are not part of this kit. Get them
            from the university and follow its rules:
          </p>
          <ul className={styles.links}>
            {STU_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <Heading as="h2" id="license">
            License
          </Heading>
          <p className="e-measure">
            The logo files, screenshots and texts on this page are licensed
            under{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
            Credit them as:
          </p>
          <p className={styles.credit}>{CREDIT}</p>
          <p className="e-measure e-muted">
            The license does not cover university logos, or the book covers and
            pages that appear in the screenshots: those belong to their rights
            holders. The
            code is under the MIT and BSD-3-Clause licenses, as stated in each
            repository.
          </p>
        </section>
      </main>
    </Layout>
  );
}
