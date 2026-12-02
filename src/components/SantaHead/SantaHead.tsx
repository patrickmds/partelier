import type { CSSVars } from '../../types/css'
import { SantaHat } from './SantaHat'
import styles from './SantaHead.module.scss'

type SantaHeadProps = {
  size?: number
}

export function SantaHead({ size = 500 }: SantaHeadProps) {
  const style: CSSVars = { '--size': `${size}px` }

  return (
    <div className={styles.santaHead} style={style}>
      <SantaHat />
    </div>
  )
}
