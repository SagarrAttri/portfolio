import { useCallback, useEffect, useState } from 'react'
import { getActivity, readCache, REFRESH_MS } from '../services/leetcode'

export default function useLeetCodeActivity() {
  const [state, setState] = useState(() => {
    const cached = readCache()
    return { data: cached, loading: !cached, error: false }
  })

  const load = useCallback((options) => {
    return getActivity(options).then(
      (data) => setState({ data, loading: false, error: false }),
      // Keep showing older data if a refresh fails.
      () => setState((prev) => ({ ...prev, loading: false, error: true })),
    )
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(() => {
      if (!document.hidden) load()
    }, REFRESH_MS)
    return () => clearInterval(timer)
  }, [load])

  const retry = () => {
    setState((prev) => ({ ...prev, loading: !prev.data, error: false }))
    load({ force: true })
  }

  return { ...state, retry }
}