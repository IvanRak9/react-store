import { useEffect, useState } from 'react'

// Returns `value` only after it stopped changing for `delay` ms.
// Used for the search input so we don't filter on every keystroke.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
