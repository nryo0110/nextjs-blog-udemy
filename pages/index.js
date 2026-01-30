import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Layout from "@/components/layout";
import utilStyles from "@/styles/utils.module.css";
import homeStyles from "@/styles/home.module.css";
import { get } from "http";
import { getPostData } from "@/lib/post";
import Head from "next/head";
import { siteTitle } from "@/components/layout";

//ssgの場合
export async function getStaticProps() {
   const allPostsData = getPostData(); // ここで投稿データを取得する処理を追加できます

   return {
    props:{
        allPostsData,
    },
   };
}


export default function Home({ allPostsData }) {
  return <Layout home>
    <Head>
      <title>{siteTitle}</title>
    </Head>
    <section className={utilStyles.headingMd}>
      <p>こんにちは、Ryo codeです。Next.jsでブログを作成しています。日々学び中</p>
    </section>

    <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
      <h2>📝エンジニアのブログ</h2>
      <div className={homeStyles.grid}>
        {allPostsData.map(({ id, title, date, thumbnail }) => (

          <article key={id}>
          <Link href={`/posts/${id}`}>
            <img src={`${thumbnail}`}
            className={homeStyles.thumbnailImage}/>
          </Link>
          <Link href={`/posts/${id}`} className={utilStyles.boldText}>
            {title}
          </Link>
          <br />
          <small className={utilStyles.lightText}>{date}</small>
        </article>

        ))}
        
      </div>
    </section>

    
  </Layout>;
}
