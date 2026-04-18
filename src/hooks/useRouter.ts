import { useState, useEffect } from 'react';

export type Page = 'home' | 'criminal' | 'family' | 'business' | 'contact';

function getPageFromHash(): Page {
  const hash = window.location.hash.replace('#', '');
  const valid: Page[] = ['home', 'criminal', 'family', 'business', 'contact'];
  return valid.includes(hash as Page) ? (hash as Page) : 'home';
}

export function useRouter() {
  const [currentPage, setCurrentPage] = useState<Page>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: Page) => {
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(page);
  };

  return { currentPage, navigate };
}
