
import { collections } from '../data/collections';
import './Home.css';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="vidara-home">

      <nav className="home-nav">
        <a href="#collections">Collections</a>
        <span>The Art of Living</span>
        <a href="#about">About</a>
      </nav>

      <header className="brand-header">
        <h1>VIDARA</h1>
        <div className="brand-ornament">
          <span />
          <i />
          <span />
        </div>
        <p>The Art of Living</p>
      </header>

      <section className="home-hero">
        <img
          src="/images/home-hero.png"
          alt="A beautifully considered transitional interior"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
      </section>

      <section className="home-intro" id="about">
  <span className="eyebrow">
    The VIDARA Philosophy
  </span>

  <h2>Beautiful spaces. Beautifully considered.</h2>

  <p>
    We've carefully curated fine furnishings and
    distinctive pieces to help you create your
    perfect space. From everyday comforts to
    extraordinary statement pieces, our collections
    bring together the elements of a home that is
    unmistakably yours.
  </p>
</section>

      <section className="home-collections" id="collections">
        <div className="section-heading">
          <span />
          <h2>Our Collections</h2>
          <span />
        </div>

        <div className="collection-grid">
          {collections.map((collection) => (
            <Link
  key={collection.id}
  to={`/${collection.id}`}
  className="collection-card"
>
              <div className="collection-image">
                <img
                  src={collection.image}
                  alt={collection.description}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden';
                  }}
                />
                <span className="collection-number">
                  {collection.number}
                </span>
              </div>

              <div className="collection-caption">
                <h3>{collection.name}</h3>
                <p>{collection.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

     <footer className="home-footer">
  <h2>VIDARA</h2>
  <p>The Art of Living</p>

  <a
    className="sister-brand"
    href="https://formaprivatewellness.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Discover FORMA — Private Wellness
  </a>
</footer>

    </main>
  );
}
