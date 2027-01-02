import { useCallback, useRef, useState } from 'react'

type AsyncOperation = () => Promise<boolean>

export function useAsyncOperation() {
  const operationRef = useRef<AsyncOperation | null>(null)
  const isRunningRef = useRef(false)
  const [isRunning, setIsRunning] = useState(false)
  const [hasError, setHasError] = useState(false)

  const run = useCallback(async (operation: AsyncOperation) => {
    if (isRunningRef.current) return false

    operationRef.current = operation
    isRunningRef.current = true
    setIsRunning(true)
    setHasError(false)

    try {
      const succeeded = await operation()
      setHasError(!succeeded)

      if (succeeded) operationRef.current = null

      return succeeded
    } catch {
      setHasError(true)
      return false
    } finally {
      isRunningRef.current = false
      setIsRunning(false)
    }
  }, [])

  const retry = useCallback(() => {
    const operation = operationRef.current

    return operation ? run(operation) : Promise.resolve(false)
  }, [run])

  const reset = useCallback(() => {
    if (isRunningRef.current) return

    operationRef.current = null
    setHasError(false)
  }, [])

  return { isRunning, hasError, run, retry, reset }
}
