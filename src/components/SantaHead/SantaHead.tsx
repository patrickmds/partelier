import type { CSSVars } from '../../types/css'
// import { SantaFace } from './SantaFace/SantaFace'
import { SantaHat } from './SantaHat'
import styles from './SantaHead.module.scss'

type SantaHeadProps = {
  size?: number
}

export function SantaHead({ size = 245 }: SantaHeadProps) {
  const style: CSSVars = { '--size': `${size}px` }

  return (
    <div className={styles.frame} style={style}>
      <div className={styles.santaHead}>
        <SantaHat />
        {/* <SantaFace /> */}
      </div>
    </div>
  )
}
