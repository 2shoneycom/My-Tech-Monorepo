import styles from "../../app/_css/home.module.css";
import Header from '@sean/header-type-a';
import HeroSlide from '@sean/hero-slide';
import AreaSection from '@sean/research-area';
import Fromtheblog from '@sean/from-the-blog';
import FeaturedNews from '@sean/featured-news';
import Footer from '@sean/footer-type-a';
import PublicationsSection from '../../app/_components/PublicationsSection';

import headerData from "../data/headerData";
import footerData from "../data/footerData";
import { getCategoryData } from "../data/categoryData";
import { loadPostsByCategories } from "../api/posts";
import { loadAllContent, loadFeaturedContent, postsToContentItems } from "../api/content";
import { type Locale, DEFAULT_LOCALE, localizedPath } from "../lib/locale";

function HomePage({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const categoryData = getCategoryData(locale);
  const blogCategories = categoryData.researchAreaData.map((item) => item.id);

  // 슬라이드 캐러셀 / Publications: 글 + 프로젝트를 합쳐 분야 상관없이 최신순
  const content = loadAllContent(locale);

  // 히어로 슬라이드쇼: 전체 콘텐츠 중 최신 5개
  const heroData = content.slice(0, 5);
  // From the blog: Blog 카테고리(Web/Algorithm/Developments)에 속한 글만, 최신 5개
  const fromtheblogData = postsToContentItems(loadPostsByCategories(blogCategories, locale), locale).slice(0, 5);
  // Featured news: frontmatter에 featured: true가 붙은 글/프로젝트만 최신순
  const featuredNewsData = loadFeaturedContent(locale).slice(0, 5);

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
      <HeroSlide data={heroData} />
      <AreaSection data={[...categoryData.researchAreaData, ...categoryData.extraCategoryData]} />
      <Fromtheblog
        viewAllLik={localizedPath("/article-search", locale)}
        data={fromtheblogData}
      />
      <FeaturedNews data={featuredNewsData} />
      <PublicationsSection posts={content} locale={locale} />
      <Footer
        logoImg={footerData.logoImg}
        socialItems={footerData.socialItems}
        locale={locale}
      />
    </div>
  );
}

export default HomePage;
