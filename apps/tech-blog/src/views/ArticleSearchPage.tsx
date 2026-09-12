import styles from "../../app/_css/blog.module.css";

import Header from "@sean/header-type-a";
import Hero_typeA from "@sean/hero-static-type-a";
import SearchLandingPage from "@sean/searchlandingpage-main";
import Footer from "@sean/footer-type-a";

import headerData from "../data/headerData";
import footerData from "../data/footerData";
import { loadAllPosts } from "../api/posts";
import { type Locale, DEFAULT_LOCALE } from "../lib/locale";

function ArticleSearchPage({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const posts = loadAllPosts(locale);

  return (
    <div className={styles.top_container}>
      <Header
        logoImg={headerData.logoImg}
        menuItems={headerData.menuItems}
        subMenuItems={headerData.subMenuItems}
        subTitles={headerData.subTitles}
        socialItems={footerData.socialItems}
        locale={locale}
      />
      <Hero_typeA />
      <SearchLandingPage results={posts} locale={locale} />
      <Footer
        logoImg={footerData.logoImg}
        socialItems={footerData.socialItems}
        locale={locale}
      />
    </div>
  );
}

export default ArticleSearchPage;
