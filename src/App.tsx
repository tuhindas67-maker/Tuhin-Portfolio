/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { FUTURE_ARTICLES } from './content/journal';
import { PUBLISHED_BOOKS } from './content/publications';
import { SITE_META, SITE_URL } from './content/site';
import { getProjectBySlug } from './data/projects';
import { normalizePath, parseRoute } from './lib/router';
import { applySeo } from './lib/seo';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ArticlePage = lazy(() =>
  import('./pages/ArticlePage').then((m) => ({ default: m.ArticlePage })),
);
const AtelierPage = lazy(() =>
  import('./pages/AtelierPage').then((m) => ({ default: m.AtelierPage })),
);
const BeyondSyllabusPage = lazy(() =>
  import('./pages/BeyondSyllabusPage').then((m) => ({ default: m.BeyondSyllabusPage })),
);
const BookDetailPage = lazy(() =>
  import('./pages/BookDetailPage').then((m) => ({ default: m.BookDetailPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const EngineeringPage = lazy(() =>
  import('./pages/EngineeringPage').then((m) => ({ default: m.EngineeringPage })),
);
const InterestsJournalPage = lazy(() =>
  import('./pages/InterestsJournalPage').then((m) => ({ default: m.InterestsJournalPage })),
);
const KikiMemorialPage = lazy(() =>
  import('./pages/KikiMemorialPage').then((m) => ({ default: m.KikiMemorialPage })),
);
const MindMeaningPage = lazy(() =>
  import('./pages/MindMeaningPage').then((m) => ({ default: m.MindMeaningPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
);
const WritingPage = lazy(() =>
  import('./pages/WritingPage').then((m) => ({ default: m.WritingPage })),
);

function getInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(SITE_META.themeStorageKey, theme);
    } catch {
      // Ignore storage access issues in restricted modes.
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const hashIndex = path.indexOf('#');
    const hash = hashIndex >= 0 ? path.slice(hashIndex + 1) : '';
    const next = normalizePath(path);
    const fullTarget = hash ? `${next}#${hash}` : next;

    const scrollToTarget = () => {
      if (hash) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    if (next === normalizePath(window.location.pathname)) {
      if (hash) {
        window.history.replaceState({}, '', fullTarget);
        scrollToTarget();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.history.pushState({}, '', fullTarget);
    setCurrentPath(next);
    window.setTimeout(scrollToTarget, 60);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const route = parseRoute(currentPath);
  const activeBook =
    route.page === 'book' && route.slug
      ? PUBLISHED_BOOKS.find((item) => item.slug === route.slug)
      : undefined;
  const activeArticle =
    route.page === 'article' && route.slug
      ? FUTURE_ARTICLES.find((item) => item.slug === route.slug)
      : undefined;
  const activeProject =
    route.page === 'project' && route.slug ? getProjectBySlug(route.slug) : undefined;

  useEffect(() => {
    switch (route.page) {
      case 'home':
        applySeo({
          title: SITE_META.fullTitle,
          description: SITE_META.defaultDescription,
          path: '/',
        });
        break;
      case 'about':
        applySeo({
          title: `About — ${SITE_META.fullTitle}`,
          description:
            'Read the English and Bengali biography of Tuhin Das — mechanical engineer (B.Tech 2025), writer, teacher, perfumer, and independent thinker.',
          path: '/about',
        });
        break;
      case 'engineering':
        applySeo({
          title: `Engineering — ${SITE_META.fullTitle}`,
          description:
            'Mechanical engineering archive of Tuhin Das: B.Tech FEM CBN tool wear thesis, thermodynamics, fluid mechanics, heat transfer, and physics notes.',
          path: '/engineering',
        });
        break;
      case 'project':
        if (activeProject) {
          applySeo({
            title: `${activeProject.shortTitle} — ${SITE_META.fullTitle}`,
            description: activeProject.tagline,
            path: `/engineering/projects/${activeProject.slug}`,
            type: 'article',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'TechArticle',
              headline: activeProject.title,
              description: activeProject.abstract,
              dateCreated: '2025-06',
              inLanguage: 'en',
              proficiencyLevel: 'Undergraduate Engineering Thesis',
              url: `${SITE_URL}/engineering/projects/${activeProject.slug}`,
              author: {
                '@type': 'Person',
                name: SITE_META.owner,
                affiliation: {
                  '@type': 'CollegeOrUniversity',
                  name: 'Regent Education and Research Foundation Group of Institutions (Affiliated to MAKAUT)',
                },
              },
              about: [
                'Finite Element Method (FEM)',
                'Cubic Boron Nitride (CBN) Cutting Tools',
                'AISI 52100 Bearing Steel',
                'Tool Wear Analysis',
              ],
            },
          });
        } else {
          applySeo({
            title: `Not Found — ${SITE_META.fullTitle}`,
            description: 'The requested engineering project page could not be found.',
            path: currentPath,
          });
        }
        break;
      case 'writing':
        applySeo({
          title: `Writing & Publications — ${SITE_META.fullTitle}`,
          description:
            'Explore published Bengali books by Tuhin Das (১৮.৯ হার্জ, আরিগাতো, ভাঁটার সময়), unpublished manuscripts, fragments, and the prose piece Nirbak.',
          path: '/writing',
        });
        break;
      case 'book':
        if (activeBook) {
          applySeo({
            title: `${activeBook.title} — ${SITE_META.fullTitle}`,
            description: activeBook.description,
            path: `/writing/books/${activeBook.slug}`,
            type: 'book',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'Book',
              name: activeBook.title,
              alternateName: activeBook.subtitle,
              inLanguage: 'bn',
              genre: activeBook.genres,
              description: activeBook.description,
              url: `${SITE_URL}/writing/books/${activeBook.slug}`,
              author: {
                '@type': 'Person',
                name: activeBook.author,
              },
              sameAs: [activeBook.pothiUrl, activeBook.googlePlayUrl],
            },
          });
        } else {
          applySeo({
            title: `Not Found — ${SITE_META.fullTitle}`,
            description: 'The requested book page could not be found.',
            path: currentPath,
          });
        }
        break;
      case 'article':
        if (activeArticle) {
          applySeo({
            title: `${activeArticle.title} — ${SITE_META.fullTitle}`,
            description: activeArticle.excerpt,
            path: `/writing/articles/${activeArticle.slug}`,
            type: 'article',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: activeArticle.title,
              description: activeArticle.excerpt,
              datePublished: activeArticle.publishedDate,
              inLanguage: activeArticle.language === 'Bengali' ? 'bn' : 'en',
              author: {
                '@type': 'Person',
                name: SITE_META.owner,
              },
            },
          });
        } else {
          applySeo({
            title: `Not Found — ${SITE_META.fullTitle}`,
            description: 'The requested article could not be found.',
            path: currentPath,
          });
        }
        break;
      case 'atelier':
        applySeo({
          title: `O⁶ Atelier — ${SITE_META.fullTitle}`,
          description:
            'Discover O⁶ Atelier, founded by Tuhin Das, and HUSH (Extrait de Parfum 25%, 30 ml, Eau Lactée). No copying. No noise. No shortcuts.',
          path: '/atelier',
        });
        break;
      case 'science':
        applySeo({
          title: `Beyond the Syllabus — ${SITE_META.fullTitle}`,
          description:
            'Explore astronomy, astrophysics, quantum measurement, the three-body problem, the Fermi paradox, and open scientific questions.',
          path: '/beyond-the-syllabus',
        });
        break;
      case 'mind':
        applySeo({
          title: `Mind, Meaning & the Absurd — ${SITE_META.fullTitle}`,
          description:
            'Read essays and inquiry on psychology, absurdism, scepticism, power, Edgar Allan Poe, epistemology, ethics, belief, and disbelief.',
          path: '/mind-meaning-absurd',
        });
        break;
      case 'interests':
        applySeo({
          title: `Interests & Journal — ${SITE_META.fullTitle}`,
          description:
            'Personal reading notes, literature, music, audio technology, psychology, philosophy, coffee, and journal reflections by Tuhin Das.',
          path: '/interests-journal',
        });
        break;
      case 'kiki':
        applySeo({
          title: `Kiki: A Bond Unbroken — ${SITE_META.fullTitle}`,
          description:
            'Kiki: A Bond Unbroken (March 2023 – August 2023) — a quiet personal memorial account and framed photograph dedicated to Kiki.',
          path: '/personal-archive/kiki-a-bond-unbroken',
        });
        break;
      case 'contact':
        applySeo({
          title: `Contact — ${SITE_META.fullTitle}`,
          description:
            'Connect with Tuhin Das via email, Instagram, Facebook, or the Amazon Author Store for writing, engineering, perfumery, or conversation.',
          path: '/contact',
        });
        break;
      default:
        applySeo({
          title: `Not Found — ${SITE_META.fullTitle}`,
          description: 'This chapter does not exist.',
          path: currentPath,
        });
        break;
    }
  }, [route.page, activeBook, activeArticle, activeProject, currentPath]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'engineering':
        return <EngineeringPage onNavigate={navigate} />;
      case 'project':
        return activeProject ? (
          <ProjectDetailPage project={activeProject} onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      case 'writing':
        return <WritingPage onNavigate={navigate} />;
      case 'book':
        return activeBook ? (
          <BookDetailPage book={activeBook} onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      case 'article':
        return activeArticle ? (
          <ArticlePage article={activeArticle} onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      case 'atelier':
        return <AtelierPage onNavigate={navigate} />;
      case 'science':
        return <BeyondSyllabusPage onNavigate={navigate} />;
      case 'mind':
        return <MindMeaningPage onNavigate={navigate} />;
      case 'interests':
        return <InterestsJournalPage onNavigate={navigate} />;
      case 'kiki':
        return <KikiMemorialPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>

      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" key={currentPath} className="flex-1 chapter-enter">
        <Suspense fallback={<div className="min-h-[60vh] bg-bg" aria-busy="true" />}>
          {renderPage()}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}
