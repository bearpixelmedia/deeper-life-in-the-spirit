import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { AMAZON_URL, author, book } from "./data";
import "./App.css";

const reveal = { rest: { y: 12 }, settled: { y: 0 } };

function AmazonButton({
  href,
  className = "",
  label = "Buy on Amazon",
}: {
  href: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={`cta ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-amazon-cta=""
    >
      <span>{label}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="cta-arrow">
        <path
          d="M5 12h12m0 0-5-5m5 5-5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

export default function App() {
  const [amazonUrl, setAmazonUrl] = useState(AMAZON_URL);
  useEffect(() => {
    const incoming = new URLSearchParams(window.location.search);
    const listing = new URL(AMAZON_URL);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
      const value = incoming.get(key);
      if (value?.trim()) listing.searchParams.set(key, value);
    }
    setAmazonUrl(listing.href);
  }, []);

  const page = (
    <div className="page">
      <div className="atmosphere" aria-hidden="true">
        <div className="atmosphere-glow atmosphere-glow--dawn" />
        <div className="atmosphere-glow atmosphere-glow--valley" />
        <div className="atmosphere-rays" />
        <div className="atmosphere-grain" />
      </div>

      <header className="site-header">
        <div className="shell site-header-inner">
          <a className="wordmark" href="#top">
            Deeper Life in the Spirit
          </a>
          <AmazonButton href={amazonUrl} className="cta--compact" label="Get the book" />
        </div>
      </header>

      <main id="top">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 className="hero-brand" id="hero-title">
              {book.title}
            </h1>
            <p className="hero-tagline">
              A year in Scripture. A life formed by the Spirit.
            </p>
            <p className="hero-support">
              Pastor Dr. Daniel Page’s 365-day journey from Genesis to Revelation—
              for readers longing to know God more intimately through His Word.
            </p>
            <div className="hero-actions">
              <AmazonButton href={amazonUrl} />
              <a className="text-link" href="#about">
                About the book
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="cover-stage">
              <motion.img
                className="cover"
                src={book.coverSrc}
                srcSet={book.coverSrcSet}
                sizes={book.coverSizes}
                alt={`Front cover of ${book.title} by ${book.author} — white dove over a sunlit valley`}
                width={1000}
                height={1499}
                decoding="async"
                fetchPriority="high"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="cover-glow" aria-hidden="true" />
            </div>
          </div>
        </section>

        <motion.section
          id="about"
          className="section about shell"
          aria-labelledby="about-heading"
          initial="rest"
          whileInView="settled"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">About the book</p>
          <h2 id="about-heading">Scripture’s story, day by day</h2>
          <div className="prose">
            {book.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </motion.section>

        <section className="section gallery shell" aria-labelledby="gallery-heading">
          <motion.div
            initial="rest"
            whileInView="settled"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">From the Amazon listing</p>
            <h2 id="gallery-heading">Front and back cover</h2>
            <p className="section-lead">
              Product photos from the Amazon page—front cover art and the full back cover.
            </p>
          </motion.div>
          <div className="gallery-grid">
            {book.gallery.map((item, index) => (
              <motion.figure
                key={item.src}
                className="gallery-item"
                initial="rest"
                whileInView="settled"
                viewport={{ once: true, amount: 0.35 }}
                variants={reveal}
                transition={{ duration: 0.65, delay: index * 0.08 }}
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes={book.galleryCoverSizes}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
                <figcaption>{item.label}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        <section className="section themes shell" aria-labelledby="themes-heading">
          <motion.div
            initial="rest"
            whileInView="settled"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Along the way</p>
            <h2 id="themes-heading">What this year invites</h2>
          </motion.div>
          <div className="theme-list">
            {book.themes.map((theme, index) => (
              <motion.article
                key={theme.title}
                className="theme-item"
                initial="rest"
                whileInView="settled"
                viewport={{ once: true, amount: 0.4 }}
                variants={reveal}
                transition={{ duration: 0.65, delay: index * 0.08 }}
              >
                <span className="theme-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{theme.title}</h3>
                <p>{theme.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <motion.section
          id="author"
          className="section author shell"
          aria-labelledby="author-heading"
          initial="rest"
          whileInView="settled"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          transition={{ duration: 0.7 }}
        >
          <div className="author-layout">
            <picture>
              <source
                type="image/webp"
                srcSet={author.portraitWebpSrcSet ?? author.portraitWebpSrc}
                sizes={author.portraitSizes}
              />
              <img
                className="author-portrait"
                src={author.portraitSrc}
                srcSet={author.portraitSrcSet}
                sizes={author.portraitSizes}
                alt={`${author.name}, ${author.role} — author of ${book.title}`}
                width={author.portraitWidth}
                height={author.portraitHeight}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="author-copy">
              <p className="eyebrow">About the author</p>
              <h2 id="author-heading">{author.name}</h2>
              <p className="author-role">{author.role}</p>
              <div className="prose">
                {author.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <p className="source-note">
                Author photo and biography from the{" "}
                <a href={amazonUrl} target="_blank" rel="noopener noreferrer">
                  {author.sourceLabel}
                </a>
                . Read{" "}
                <a href="https://crestviewcanton.com/our-staff">Dr. Page’s church staff profile</a>.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="buy"
          className="section buy shell"
          aria-labelledby="buy-heading"
          initial="rest"
          whileInView="settled"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          transition={{ duration: 0.7 }}
        >
          <div className="buy-layout">
            <div className="buy-copy">
              <p className="eyebrow">Get the book</p>
              <h2 id="buy-heading">Begin the journey on Amazon</h2>
              <p className="section-lead">
                Paperback · {book.pages} pages · {book.price} · {book.publisher} ·{" "}
                {book.publicationDate}
              </p>
              <dl className="meta-list">
                <div>
                  <dt>ISBN-13</dt>
                  <dd>{book.isbn13}</dd>
                </div>
                <div>
                  <dt>ASIN</dt>
                  <dd>{book.asin}</dd>
                </div>
                <div>
                  <dt>Language</dt>
                  <dd>{book.language}</dd>
                </div>
              </dl>
              <AmazonButton href={amazonUrl} label="Buy Deeper Life in the Spirit" />
            </div>
            <div className="buy-covers" aria-hidden="true">
              <img
                className="buy-cover buy-cover--front"
                src={book.coverSrc}
                srcSet={book.coverSrcSet}
                sizes={book.buyCoverSizes}
                alt=""
                width={1000}
                height={1499}
                loading="lazy"
              />
              <img
                className="buy-cover buy-cover--back"
                src={book.coverBackSrc}
                srcSet={book.coverBackSrcSet}
                sizes={book.buyCoverSizes}
                alt=""
                width={600}
                height={900}
                loading="lazy"
              />
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="site-footer">
        <div className="shell site-footer-inner">
          <p>
            © 2026 {book.author}. {book.title}.
          </p>
          <p>
            Built with <span role="img" aria-label="love">♥</span> by{" "}
            <a
              href="https://www.bearpixelmedia.com/"
              title="Website by Bear Pixel Media"
            >
              Bear Pixel Media
            </a>
            . v0.1.0
          </p>
          <p>
            Cover art, product photos, and listing details from the{" "}
            <a href={amazonUrl} target="_blank" rel="noopener noreferrer">
              Amazon listing
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );

  return <MotionConfig reducedMotion="user">{page}</MotionConfig>;
}
