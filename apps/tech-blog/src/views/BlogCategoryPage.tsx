import styles from "../../app/_css/subCategory.module.css";

import Header from '@sean/header-type-a';
import Hero_typeB from '@sean/hero-static-type-b';
import Footer from '@sean/footer-type-a';
import PublicationsSection from '../../app/_components/PublicationsSection';

import headerData from "../data/headerData";
import footerData from "../data/footerData";
import { getCategoryData } from "../data/categoryData";
import { loadPostsByCategory } from "../api/posts";
import { postsToContentItems } from "../api/content";
import { type Locale, DEFAULT_LOCALE } from "../lib/locale";

function BlogCategoryPage({ category, locale = DEFAULT_LOCALE }: { category: string; locale?: Locale }) {
  const categoryData = getCategoryData(locale);
  const heroContents = categoryData.researchAreaData;
  const currentHero = heroContents.find(
    (item) => item.id.toLowerCase() === category.toLowerCase()
  ) || heroContents[0];

  const posts = postsToContentItems(loadPostsByCategory(category, locale), locale);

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
      <Hero_typeB
        img={currentHero.icon}
        category={null}
        title={currentHero.title}
        description={currentHero.description}
      />
      <PublicationsSection posts={posts} locale={locale} />
      <Footer
        logoImg={footerData.logoImg}
        socialItems={footerData.socialItems}
        locale={locale}
      />
    </div>
  );
}

export default BlogCategoryPage;
