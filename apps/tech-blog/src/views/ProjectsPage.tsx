import styles from "../../app/_css/subCategory.module.css";

import Header from "@sean/header-type-a";
import Hero_typeB from "@sean/hero-static-type-b";
import Footer from "@sean/footer-type-a";
import ProjectGrid from "../../app/_components/ProjectGrid";

import headerData from "../data/headerData";
import footerData from "../data/footerData";
import { getCategoryData } from "../data/categoryData";
import { loadAllProjects } from "../api/projects";
import { type Locale, DEFAULT_LOCALE } from "../lib/locale";

const CATEGORY = "Projects";

function ProjectsPage({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const categoryData = getCategoryData(locale);
  const heroContents = categoryData.extraCategoryData;
  const currentHero = heroContents.find(
    (item) => item.id.toLowerCase() === CATEGORY.toLowerCase()
  ) || heroContents[0];

  const projects = loadAllProjects(locale);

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
      <ProjectGrid projects={projects} locale={locale} />
      <Footer
        logoImg={footerData.logoImg}
        socialItems={footerData.socialItems}
        locale={locale}
      />
    </div>
  );
}

export default ProjectsPage;
