import { useEffect, useState } from 'react'
import type { Text } from './lang'

// The four pages are four camera shots of one scene, so routing is just
// "which shot", kept in the URL so every page can be linked to.
export type Route = 'landing' | 'projects' | 'experience' | 'about'

// The artifact's address only carries a plain #name, so the shots are hashes:
// #work-menu is the projects shot, opened on that project's tray.
const PATHS: Record<Route, string> = { landing: 'home', projects: 'work', experience: 'hire', about: 'about' }

// what the nav and the tags on the set call each page
export const LABELS: Record<Exclude<Route, 'landing'>, Text> = {
  projects: '作品',
  experience: '找我做什麼',
  about: '關於我',
}

const here = () => location.hash.slice(1)

function fromPath(path: string): Route {
  const clean = path.split('-')[0]
  return (Object.keys(PATHS) as Route[]).find((r) => PATHS[r] === clean) ?? 'landing'
}

export function pathOf(route: Route) {
  return '#' + PATHS[route]
}

export function useRoute() {
  const [path, setPath] = useState(here())
  const route = fromPath(path)

  useEffect(() => {
    const on = () => setPath(here())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const go = (next: Route) => {
    if (next !== route) location.hash = PATHS[next]
  }

  return [route, go, path] as const
}
