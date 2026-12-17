import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <Link href="/#hero-title" aria-label="トップページへ">
            <Image src="/logo.svg" alt="SIMPLE" width={170} height={55} />
          </Link>
          <p>テクノロジーの力で世界を変える</p>
        </div>
        <nav className={styles.navigation} aria-label="フッターナビゲーション">
          <Link href="/#hero-title">トップ</Link>
          <Link href="/#news-title">ニュース</Link>
        </nav>
      </div>
      <div className={styles.copyright}>
        <small>© SIMPLE Inc.</small>
      </div>
    </footer>
  );
}
