
import { Link, useParams } from 'react-router-dom';
import { getCollectionById } from '../data/collections';
import { getProductsByCollection } from '../data/products';
import './Showroom.css';

export default function Showroom() {
  const { collectionId } = useParams();

  const collection = getCollectionById(collectionId || '');
  const products = getProductsByCollection(collectionId || '');

  if (!collection) {
    return (
      <main className="showroom-not-found">
        <h1>Collection Not Found</h1>
        <Link to="/">Return to VIDARA</Link>
      </main>
    );
  }

  return (
    <main className="showroom">

      <nav className="showroom-nav">
        <Link to="/#collections" className="showroom-back">
          ← Collections
        </Link>

        <Link to="/" className="showroom-brand">
          VIDARA
        </Link>

        <span className="showroom-index">
          {collection.number} / 07
        </span>
      </nav>

      <section className="showroom-hero">
        <img
          src={collection.image}
          alt={collection.description}
        />
      </section>

      <section className="showroom-intro">
        <span className="showroom-eyebrow">
          Collection {collection.number}
        </span>

        <h1>{collection.name}</h1>
        <h2>{collection.subtitle}</h2>
        <p>{collection.description}</p>
      </section>

      <section className="showroom-selection">

        <div className="selection-heading">
          <span />
          <h2>Our Selection</h2>
          <span />
        </div>

        <div className="selection-ornament">◇</div>

        <p className="selection-description">
          Selected for their craftsmanship, character
          and place in the considered home.
        </p>

        <div className="showroom-product-grid">

          {products.length > 0 ? (
            products.map((product) => (
              <Link
                to={`/product/${product.id}`}
                className="showroom-product"
                key={product.id}
              >
                <div className="showroom-product-image">

                  {product.images[0] ? (
  <img
    src={product.images[0]}
    alt={product.name}
    loading="lazy"
  />
) : (
  <div className="placeholder-image">
    <div className="placeholder-frame">
      <span className="placeholder-symbol">◇</span>
      <h3>Photography Coming Soon</h3>
      <span className="placeholder-brand">VIDARA</span>
    </div>
  </div>
)}

                  {product.featured && (
                    <span className="featured-label">
                      The VIDARA Edit
                    </span>
                  )}

                </div>

                <div className="showroom-product-caption">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p>{product.manufacturer}</p>
                </div>
              </Link>
            ))
          ) : (
            
<>
  {[1, 2, 3].map((item) => (
    <Link
  to={`/preview/${collection.id}`}
  className="placeholder-product"
  key={item}
>
      <div className="placeholder-image">
        <div className="placeholder-frame">
          <span className="placeholder-symbol">◇</span>
          <h3>Your Product Here</h3>
          <span className="placeholder-brand">
            VIDARA
          </span>
        </div>
      </div>

      <div className="showroom-product-caption">
        <h3>Coming Soon</h3>
        <p>Our Upcoming Selection</p>
      </div>
    </Link>
  ))}
</>

          )}

        </div>
      </section>

      <footer className="home-footer">
        <Link to="/">
          <h2>VIDARA</h2>
        </Link>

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
