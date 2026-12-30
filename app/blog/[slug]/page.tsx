import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleToc } from '@/components/editorial/ArticleToc';
import { EditorialSidebar } from '@/components/editorial/EditorialSidebar';
import { headingId } from '@/components/editorial/headingId';
import { blogPosts, blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';
import styles from '../editorial.module.css';

const origin = `https://${site.domain}`;
const formatPublishedDate = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
const inlineLinkPattern = /(\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g;

function renderInline(text: string) {
  return text
    .split(inlineLinkPattern)
    .filter(Boolean)
    .map((part, index) => {
      const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (!match) return <Fragment key={`text-${index}`}>{part}</Fragment>;
      const [, label, href] = match;
      if (href.startsWith('/')) {
        return <Link key={`link-${index}`} className={styles.inlineLink} href={href}>{label}</Link>;
      }
      return <a key={`link-${index}`} className={styles.inlineLink} href={href} rel="noopener noreferrer">{label}</a>;
    });
}

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return {};
  const coverImage = post.thumbnail ?? `/visual/blog-${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: `${site.name} Editorial Team` }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      images: [{ url: coverImage, alt: `Editorial photograph for “${post.title}”` }],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();
  const heroImage = post.heroImage ?? post.thumbnail ?? `/visual/blog-${post.slug}`;

  const sameCategory = blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category);
  const related = (sameCategory.length > 0
    ? sameCategory
    : blogPosts.filter((item) => item.slug !== post.slug)
  ).slice(0, 3);
  const faqHeading = 'Common questions answered';
  const ctaHeading = 'Turn the workflow into a clear role brief';
  const tocItems = [
    ...post.sections.map((section) => ({ label: section.heading })),
    ...(post.faq.length ? [{ label: faqHeading }] : []),
    { label: ctaHeading },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    mainEntityOfPage: `${origin}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: `${site.name} Editorial Team` },
    publisher: { '@type': 'Organization', name: site.name },
    image: `${origin}${heroImage}`,
  };
  const faqSchema = post.faq.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  } : null;

  return (
    <main className={styles.page} id="article-top">
      <div className={styles.progress} aria-hidden="true" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />}

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}><Link href="/blog">Field notes</Link> / {post.category}</p>
              <h1>{post.title}</h1>
              <p className={styles.deck}>{post.description}</p>
              <p className={styles.byline}>
                <span>By {site.name} Editorial Team</span>
                <span><time dateTime={post.publishedAt}>{`Published ${formatPublishedDate(post.publishedAt)}`}</time></span>
                <span>{post.readTime}</span>
              </p>
            </div>
            <div className={styles.heroMedia}>
              <Image
                className={styles.heroImage}
                src={heroImage}
                alt={`Editorial photograph for “${post.title}”`}
                width={1200}
                height={630}
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </header>

      <div className={styles.articleShell}>
        <EditorialSidebar
          toc={<ArticleToc items={tocItems} variant="rail" />}
          relatedLabel="Continue reading"
          related={related.map((item) => ({ href: `/blog/${item.slug}`, label: item.title, kicker: item.category }))}
          ctaTitle="Make one recurring workflow reviewable."
          ctaBody="Start with the queue, source material, expected output, and accountable reviewer."
          ctaId="cta-blog-sidebar-schedulecall"
        />

        <article className={styles.article} data-article-body="true">
          <ArticleToc items={tocItems} variant="mobile" />

          <aside className={styles.articleBanner} data-article-banner="true" aria-label="Closing preparation support">
            <div className={styles.articleBannerCopy}>
              <p className={styles.bannerEyebrow}>Home Loan Processors</p>
              <p className={styles.bannerHeading}>Need help preparing refinance closing files?</p>
            </div>
            <a id="cta-blog-top-consultation" data-banner-cta="true" className={`${styles.bannerButton} owner-sheet-banner-button`} href="/contact-us">Talk with our team</a>
          </aside>

          {post.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <section className={styles.articleSection}>
                <h2 id={headingId(section.heading)}>{section.heading}</h2>
                {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{renderInline(paragraph)}</p>)}
              </section>
              {index === 2 && (
                <aside className={styles.articleBanner} data-article-banner="true" aria-label="Refinance workflow consultation">
                  <div className={styles.articleBannerCopy}>
                    <p className={styles.bannerEyebrow}>Working session</p>
                    <p className={styles.bannerHeading}>Make the service handoff clear on every file.</p>
                    <p className={styles.bannerText}>Bring us the checklists, dates, and packet records that slow closings down. Your licensed team keeps every lending decision.</p>
                  </div>
                  <a id="cta-blog-middle-consultation" data-banner-cta="true" className={`${styles.bannerButton} owner-sheet-banner-button`} href="/contact-us">Request a consultation</a>
                </aside>
              )}
            </Fragment>
          ))}

          {post.faq.length > 0 && (
            <section className={styles.articleSection}>
              <h2 id={headingId(faqHeading)}>{faqHeading}</h2>
              {post.faq.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{renderInline(item.a)}</p>
                </div>
              ))}
            </section>
          )}

          {post.references && post.references.length > 0 && (
            <section className={styles.references} aria-label="References">
              <h2 className={styles.referencesTitle}>References</h2>
              <ul className={styles.sourceList}>
                {post.references.map((item) => (
                  <li key={item.url}>
                    <a className={styles.inlineLink} href={item.url} rel="noopener noreferrer">{item.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={`${styles.articleBanner} ${styles.finalCta}`} data-article-banner="true">
            <div className={styles.articleBannerCopy}>
              <p className={styles.bannerEyebrow}>From field note to operating brief</p>
              <h2 id={headingId(ctaHeading)} className={styles.bannerHeading}>{ctaHeading}</h2>
              <p className={styles.bannerText}>Bring the recurring work that consumes the most attention. We will help define its scope, evidence, handoff, and review points.</p>
            </div>
            <Link id="cta-blog-final-bookcall" data-banner-cta="true" className={`${styles.bannerButton} owner-sheet-banner-button`} href="/contact-us">Request a consultation</Link>
          </section>
        </article>
      </div>
    </main>
  );
}
