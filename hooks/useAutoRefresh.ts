import { useEffect } from 'react'

export function useAutoRefresh(callback: () => void, intervalMs = 30000) {
  useEffect(() => {
    callback() // fetch immediately on mount
    const interval = setInterval(callback, intervalMs)
    return () => clearInterval(interval) // cleanup on unmount
  }, [])
}