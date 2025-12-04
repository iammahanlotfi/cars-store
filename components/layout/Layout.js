import styles from "./Layout.module.css" ; 
import Link from "next/link" ; 

function Layout({ children }) {
  return (
    <>
        <header className={styles.header} >

            <Link href="/">
            <h2>LOTFICAR</h2>
            <p>Choose and buy your car</p>
            </Link>

        </header>

            <div className={styles.container} > 
                {children}
            </div>

        <footer className={styles.footer} >
            Mahan Lotfi Next.js course | Car Project &copy;
        </footer>
    </>
  )
}

export default Layout