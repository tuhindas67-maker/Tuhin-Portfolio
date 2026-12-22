export interface ParsedRoute {
  page:
    | 'home'
    | 'about'
    | 'engineering'
    | 'project'
    | 'writing'
    | 'book'
    | 'article'
    | 'atelier'
    | 'science'
    | 'mind'
    | 'interests'
    | 'kiki'
    | 'contact'
    | 'not-found';
  slug?: string;
}

export function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function parseRoute(pathname: string): ParsedRoute {
  const path = normalizePath(pathname);

  if (path === '/') return { page: 'home' };
  if (path === '/about') return { page: 'about' };
  if (path === '/engineering') return { page: 'engineering' };
  if (path.startsWith('/engineering/projects/')) {
    const slug = decodeURIComponent(path.slice('/engineering/projects/'.length));
    if (slug && !slug.includes('/')) return { page: 'project', slug };
  }
  if (path === '/writing') return { page: 'writing' };
  if (path.startsWith('/writing/books/')) {
    const slug = decodeURIComponent(path.slice('/writing/books/'.length));
    if (slug && !slug.includes('/')) return { page: 'book', slug };
  }
  if (path.startsWith('/writing/articles/')) {
    const slug = decodeURIComponent(path.slice('/writing/articles/'.length));
    if (slug && !slug.includes('/')) return { page: 'article', slug };
  }
  if (path === '/atelier') return { page: 'atelier' };
  if (path === '/beyond-the-syllabus') return { page: 'science' };
  if (path === '/mind-meaning-absurd') return { page: 'mind' };
  if (path === '/interests-journal') return { page: 'interests' };
  if (path === '/personal-archive/kiki-a-bond-unbroken') return { page: 'kiki' };
  if (path === '/contact') return { page: 'contact' };

  return { page: 'not-found' };
}
