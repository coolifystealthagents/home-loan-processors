import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from '@/app/blog/editorial.module.css';

type RelatedItem = {
  href: string;
  label: string;
  kicker?: string;
};

type EditorialSidebarProps = {
  toc?: ReactNode;
  related: RelatedItem[];
  relatedLabel: string;
  ctaTitle: string;
  ctaBody: string;
  ctaId: string;
};

export function EditorialSidebar({
  toc,
  related,
  relatedLabel,
  ctaTitle,
  ctaBody,
  ctaId,
}: EditorialSidebarProps) {
  return (
    <aside className={styles.sidebar} aria-label="Article sidebar">
      {toc}
      {related.length > 0 && (
        <div className={styles.sidebarSection}>
          <p className={styles.railLabel}>{relatedLabel}</p>
          <ul className={styles.relatedList}>
            {related.map((item) => (
              <li key={item.href}>
                {item.kicker && <span>{item.kicker}</span>}
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className={styles.sidebarCta}>
        <p className={styles.railLabel}>Working session</p>
        <h2>{ctaTitle}</h2>
        <p>{ctaBody}</p>
        <Link id={ctaId} className={styles.button} href="/contact-us">
          Request a consultation
        </Link>
      </div>
    </aside>
  );
}
