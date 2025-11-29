import styles from './Header.module.css'
import { PhoneFilled } from '@ant-design/icons'

export const Header = () => {
  return (
    <div className={styles.header}>
      <div className={styles.headerInner}>

        <p className={styles.logo}>Сделали<br/>финики</p>

        <div className={styles.nav}>
          <button className={styles.navBtn}>Выбор ремонта</button>
          <button className={styles.navBtn}>Как это работает?</button>
          <button className={styles.navBtn}>Частые вопросы</button>
        </div>

        <div className={styles.phoneBlock}>
          <PhoneFilled className={styles.phoneIcon}/>
          <p className={styles.phoneText}>7(968) 15 09 15</p>
        </div>

      </div>
    </div>
  )
}
