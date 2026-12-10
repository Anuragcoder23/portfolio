import { useEffect, useState } from 'react'

const read = () => (window.location.hash.startsWith('#/projects') ? 'projects' : 'home')

export function useHashRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
