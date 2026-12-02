import type { CSSProperties } from 'react'

export type CSSVars = CSSProperties & {
  [key: `--${string}`]: string | number
}
