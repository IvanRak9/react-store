import { useEffect, useRef, useState } from 'react'

// Generic data-loading hook.
// - re-runs when `deps` change, cancels the previous request (AbortController)
// - returns { data, loading, error, retry }
//
// Usage: const { data, loading, error, retry } = useFetch(({ signal }) => getProduct(id, { signal }), [id])
export function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  // Always call the latest fetcher without re-running the effect on every render
  const fetcherRef = useRef(fetcher)
  useEffect(() => {
    fetcherRef.current = fetcher
  })

  const depsKey = JSON.stringify(deps)

  useEffect(() => {
    const controller = new AbortController()

    fetcherRef.current({ signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, loading: false, error })
      })

    return () => controller.abort()
  }, [depsKey, attempt])

  const retry = () => {
    setState({ data: null, loading: true, error: null })
    setAttempt((a) => a + 1)
  }

  return { ...state, retry }
}
