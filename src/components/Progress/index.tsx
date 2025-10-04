import * as React from "react"

import { Progress as ProgressUI } from "@/components/ui/progress"

export function Progress(loading: boolean, timestamp: number = 0) {
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    if (!loading) {
      setProgress(0)
      return
    }
    setProgress(13)
    const timer = setTimeout(() => setProgress(100), Math.max(timestamp, 50))
    return () => clearTimeout(timer)
  }, [loading, timestamp])

  return <ProgressUI value={progress} />
}
