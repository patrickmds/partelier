import styles from './SantaHat.module.scss'

export const SantaHat = () => {
  return (
    <div className={styles.hat}>
      <div className={styles.pompom} />
      <div className={styles.coneFront} />
      <div className={styles.coneBack} />
      <div className={styles.fur} />
    </div>
  )
}
