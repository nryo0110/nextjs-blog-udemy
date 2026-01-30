import Head from "next/head";
import StyleSheet from "./layout.module.css";
import utilStyles from "@/styles/utils.module.css";
import Link from "next/link";

const  name = "Ryo code";
export const   siteTitle = "Next.js blog";

function Layout({ children , home}) {
    return<div className={StyleSheet.container}>
    <Head>
      <link rel="icon" href="/favicon.ico" />
    </Head>
    <header className={StyleSheet.header}>
        {home ? (
            <>
            <img src="/images/profile.png" className={`${utilStyles.borderCircle} ${StyleSheet.headerHomeImage}`}/>
            <h1 className={utilStyles.heading2Xl}>{name}</h1>
            </>
        ):(
            <>
            <img src="/images/profile.png" className={`${utilStyles.borderCircle}`}/>
            <h1 className={utilStyles.heading2Xl}>{name}</h1>
            </>
        )}
        
    </header>
    <main>{children}</main>
    {!home && (
        <div>
            <Link href="/">←ホームに戻る</Link>
        </div>
    )}
    
    </div>;
}

export default Layout;