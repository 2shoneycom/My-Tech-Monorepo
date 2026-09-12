import Link from 'next/link';
import styles from './css/promoA.module.css';

function PromoA({ item, detailsOn = true, descciptOn = true, categoryOn = true, mediaClassName, titleClassName, locale = "ko" }) {
  const prefix = locale === "en" ? "/en" : "";
  return (
    <div className={styles.PromoA}>
      <div className={`${styles.PromoA_media} ${mediaClassName || ''}`}>
        <Link className={styles.Link} href={item.href}>
          <picture>
            <img className={styles.Image} data-image-size="promoMedium" alt={`${item.title} + _image`} src={item.thumbnail} />
          </picture>
        </Link>
      </div>
      <div className={styles.PromoA_content}>
        <div className={`${styles.PromoA_title} ${titleClassName || ''}`}>
          <Link className={styles.Link} href={item.href}>
            {item.title}
          </Link>
        </div>
        {
          detailsOn ?
            <div className={styles.PromoA_details}>
              <div className={styles.PromoA_date}>
                {item.date}
              </div>
              <div className={styles.PromoA_duration}>
                {/* ::before */}
                {item.readDuration}
              </div>
            </div> :
            null
        }
        {
          descciptOn ?
            <div className={styles.PromoA_description}>
              {item.subTitle}
            </div> :
            null
        }
        {
          categoryOn && item.category ?
            <div className={styles.PromoA_category}>
              <Link className={styles.Link} href={`${prefix}/blog/${item.category.toLowerCase()}`}>
                {item.category}
              </Link>
            </div> :
            null
        }
      </div>
    </div>
  );
}

export default PromoA;