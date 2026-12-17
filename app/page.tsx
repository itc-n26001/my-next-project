import Image from "next/image";
import styles from "./page.module.css";

type NewsItem = {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
};

const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "渋谷にオフィスを移転しました",
    category: "更新情報",
    publishedAt: "2023-05-19",
  },
  {
    id: "2",
    title: "当社CEOが業界リーダーTOP30に選出されました",
    category: "更新情報",
    publishedAt: "2023-05-19",
  },
  {
    id: "3",
    title: "overwatchがTOP10入り！",
    category: "ゲーム",
    publishedAt: "2023-06-01",
  },
  {
    id: "4",
    title: "新しいスマホが発売されました！",
    category: "テクノロジー",
    publishedAt: "2023-06-02",
  },
];

function NewsEntries({ items }: { items: NewsItem[] }) {
  return (
    <ul className={styles.newsList}>
      {items.map((item) => (
        <li className={styles.newsItem} key={item.id}>
          <Image
            className={styles.thumbnail}
            src="/no-image.png"
            alt=""
            width={160}
            height={105}
          />
          <div className={styles.newsContent}>
            <h3>{item.title}</h3>
            <div className={styles.newsMeta}>
              <span className={styles.category}>{item.category}</span>
              <time dateTime={item.publishedAt}>
                <Image src="/clock.svg" alt="" width={14} height={14} />
                {item.publishedAt.replaceAll("-", "/")}
              </time>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const visibleNews = newsItems.slice(0, 2);
  const moreNews = newsItems.slice(2);

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Image
          className={styles.heroImage}
          src="/img-mv.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroContent}>
          <h1 id="hero-title">テクノロジーの力で世界を変える</h1>
          <p>私たちは世界をリードしているグローバルテックカンパニーです。</p>
        </div>
      </section>

      <section className={styles.news} aria-labelledby="news-title">
        <h2 id="news-title">News</h2>
        <NewsEntries items={visibleNews} />
        {moreNews.length > 0 && (
          <details className={styles.more}>
            <summary>
              <span className={styles.moreLabel}>もっと見る</span>
              <span className={styles.lessLabel}>閉じる</span>
            </summary>
            <div className={styles.moreContent}>
              <NewsEntries items={moreNews} />
            </div>
          </details>
        )}
      </section>
    </main>
  );
}
