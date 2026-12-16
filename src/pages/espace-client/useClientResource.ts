import { useCallback, useEffect, useRef, useState } from 'react'

export function useClientResource<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T>()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const attempted = useRef(0)

  const loadData = useCallback(() => {
    const request = ++attempted.current
    return Promise.resolve()
      .then(load)
      .then(
        (result) => {
          if (request !== attempted.current) return
          setData(result)
          setStatus('ready')
        },
        () => {
          if (request === attempted.current) setStatus('error')
        },
      )
  }, [load])

  const invalidate = useCallback(() => {
    attempted.current++
  }, [])

  useEffect(() => {
    void loadData()
    return invalidate
  }, [loadData, invalidate])

  const reload = useCallback(() => {
    setStatus('loading')
    return loadData()
  }, [loadData])

  return { data, status, reload, setData }
}
