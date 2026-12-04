import styles from './SantaFace.module.scss'

export const SantaFace = () => {
  return (
    <div className={styles.face}>
      <div className={styles.skin} />
      <div className={styles.eyes} />
      <div className={styles.ears} />
    </div>
  )
}
