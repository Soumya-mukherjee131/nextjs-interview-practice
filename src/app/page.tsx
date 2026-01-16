import Link from "next/dist/client/link";
import styles from '../style/HomePage.module.css'

export default function Home() {
  return (
    <>
    <div className={styles.mainContainer}>
    <h1 className={styles.title}>Welcome to Next.js App!</h1>
    <Link href="/login"><button className={styles.loginButton}>LOGIN HERE</button></Link>
    </div>
    </>
  );
}
