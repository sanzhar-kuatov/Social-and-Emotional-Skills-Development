import { useEffect, useState } from 'react';

/** Tiny hash router: #/ , #/m/<moduleId>/<activityIndex> , #/teacher. Works from file:// too. */
export type Route =
  | { name: 'home' }
  | { name: 'module'; moduleId: string; activity: number }
  | { name: 'teacher' };

function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'm' && parts[1]) return { name: 'module', moduleId: parts[1], activity: Math.max(0, Number(parts[2]) || 0) };
  if (parts[0] === 'teacher') return { name: 'teacher' };
  return { name: 'home' };
}

export function navigate(to: string) {
  window.location.hash = to;
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
