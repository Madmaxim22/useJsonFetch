import { useEffect, useState } from 'react'

type JsonValue = Record<string, unknown> | Array<unknown> | string | number | boolean | null

export default function useJsonFetch(url: string, options?: RequestInit) {
  const [data, setData] = useState<JsonValue | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!url) {
      setData(null)
      setLoading(false)
      setError(null)
      return
    }

    const controller = new AbortController()

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      setData(null)

      try {
        const response = await fetch(url, {
          ...options,
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status} ${response.statusText}`)
        }

        if (response.status === 204) {
          setData(null)
        } else {
          const payload = (await response.json()) as JsonValue
          setData(payload)
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return
        }

        if (err instanceof Error) {
          setError(err)
        } else {
          setError(new Error('Unknown error'))
        }
      } finally {
        setLoading(false)
      }
    }

    void fetchData()

    return () => {
      controller.abort()
    }
  }, [url, options])

  return [data, loading, error] as const
}
