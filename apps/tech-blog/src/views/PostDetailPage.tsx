import styles from "../../app/_css/blogPost.module.css";

import Header from "@sean/header-type-a";
import ArticlePage from "@sean/articlePage-main";
import Footer from "@sean/footer-type-a";
import { getPostById, type Post } from "../api/posts";

import headerData from "../data/headerData";
import footerData from "../data/footerData";
import { type Locale, DEFAULT_LOCALE } from "../lib/locale";

async function PostDetailPage({ id, locale = DEFAULT_LOCALE }: { id: string; locale?: Locale }) {
  let postData: Post | null = null;
  try {
    postData = await getPostById(id, locale);
  } catch (err) {
    console.error("게시글 로드 실패:", (err as Error).message);
  }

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
      {!postData
        ? <h2>Something went wrong</h2>
        : <ArticlePage
          article_category={postData.category}
          article_headLine={postData.title}
          article_subHeadLine={postData.subTitle}
          article_author={postData.author}
          article_date={postData.date}
          article_readDuration={postData.readDuration}
          article_content={postData.content}
          article_tags={postData.tag}
        />
      }
      <Footer
        logoImg={footerData.logoImg}
        socialItems={footerData.socialItems}
        locale={locale}
      />
    </div>
  );
}

export default PostDetailPage;
