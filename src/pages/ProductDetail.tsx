
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  getProductById,
  getProductsByCollection,
} from '../data/products';

import type { Product } from '../data/products';
import { getCollectionById } from '../data/collections';
import Footer from '../components/Footer';

import './ProductDetail.css';

export default function ProductDetail() {
  const { productId, collectionId } = useParams();

  // MANUFACTURER PREVIEW

  if (collectionId) {
    const collection = getCollectionById(collectionId);

    if (collection) {
      return (
        <ProductContent
          key={`preview-${collection.id}`}
          preview
          product={{
            id: `preview-${collection.id}`,
            collection: collection.id as Product['collection'],
            category: 'Upcoming Selection',
            name: 'Your Product Here',
            manufacturer: 'Your Brand',
            price: 'Pricing upon selection',
            description:
              'A dedicated presentation of your product, its craftsmanship, materials and distinctive features. Each VIDARA selection receives its own thoughtfully designed product page, connecting discerning clients directly with the manufacturer.',
            images: [],
            specifications: [
              {
                label: 'Dimensions',
                value: 'Manufacturer specifications',
              },
              {
                label: 'Materials',
                value: 'Manufacturer specifications',
              },
              {
                label: 'Finishes',
                value: 'Available options',
              },
              {
                label: 'Delivery',
                value: 'Direct from manufacturer',
              },
            ],
            manufacturerUrl: '',
          }}
        />
      );
    }
  }

  // REAL PRODUCT

  const product = getProductById(productId || '');

  if (!product) {
    return (
      <main className="showroom-not-found">
        <h1>Product Not Found</h1>
        <Link to="/">Return to VIDARA</Link>
      </main>
    );
  }

  return (
    <ProductContent
      key={product.id}
      product={product}
    />
  );
}

function ProductContent({
  product,
  preview = false,
}: {
  product: Product;
  preview?: boolean;
}) {
  const [activeImage, setActiveImage] = useState(0);

  const orderUrl =
  product.affiliateProductUrl ||
  product.affiliateUrl ||
  product.manufacturerUrl;

const isAmazon = product.price === 'Check price on Amazon';

  const relatedProducts = getProductsByCollection(
    product.collection
  )
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const details = [
    ...(product.materials?.length
      ? [
          {
            label: 'Materials',
            value: product.materials.join(', '),
          },
        ]
      : []),

    ...(product.finishes?.length
      ? [
          {
            label: 'Available Finishes',
            value: product.finishes.join(', '),
          },
        ]
      : []),

    ...product.specifications,
  ];

  return (
    <main className="product-detail">

      {/* NAVIGATION */}

      <nav className="detail-nav">
        <Link to={`/${product.collection}`}>
          ← Return to {product.collection}
        </Link>

        <Link to="/" className="detail-brand">
          VIDARA
        </Link>

        <span>The Art of Living</span>
      </nav>

      <section className="detail-layout">

        {/* PRODUCT GALLERY */}

        <div className="detail-gallery">
          <div className="detail-main-image">

            {/* PLACEHOLDER PREVIEW */}

            {(preview || !product.images[activeImage]) && (
              <div className="detail-preview-image">
                <div className="placeholder-frame">
                  <span className="placeholder-symbol">
                    ◇
                  </span>

                  <h3>
  {preview ? 'Your Product Here' : 'Photography Coming Soon'}
</h3>

                  <span className="placeholder-brand">
                    VIDARA
                  </span>
                </div>
              </div>
            )}

            {/* REAL PRODUCT IMAGE */}

            {!preview && product.images[activeImage] && (
              <img
                src={product.images[activeImage]}
                alt={`${product.name} — view ${activeImage + 1}`}
              />
            )}

            {product.featured && (
              <span className="detail-featured">
                The VIDARA Edit
              </span>
            )}

            {/* GALLERY ARROWS */}

            {product.images.length > 1 && (
              <>
                <button
                  className="gallery-arrow gallery-prev"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveImage(
                      (activeImage - 1 + product.images.length)
                      % product.images.length
                    )
                  }
                >
                  ‹
                </button>

                <button
                  className="gallery-arrow gallery-next"
                  aria-label="Next image"
                  onClick={() =>
                    setActiveImage(
                      (activeImage + 1) % product.images.length
                    )
                  }
                >
                  ›
                </button>
              </>
            )}

          </div>

          {/* THUMBNAILS */}

          {product.images.length > 1 && (
            <div className="detail-thumbnails">

              {product.images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  className={
                    activeImage === index
                      ? 'detail-thumbnail active'
                      : 'detail-thumbnail'
                  }
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  onClick={() => setActiveImage(index)}
                >
                  <img
                    src={image}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              ))}

            </div>
          )}

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="detail-information">

          <div className="detail-category">
            <Link to={`/${product.collection}`}>
              {product.collection}
            </Link>

            <span> / </span>

            {product.category}
          </div>

          <h1>{product.name}</h1>

          <p className="detail-manufacturer">
            {product.manufacturer}
          </p>

          <p className="detail-price">
            {product.price}
          </p>

          <div className="detail-divider" />

          <p className="detail-description">
            {product.description}
          </p>

          {/* AVAILABLE FINISHES */}

          {product.finishes && product.finishes.length > 0 && (
            <div className="detail-finishes">

              <h3>Available Finishes</h3>

              <div className="finish-options">
                {product.finishes.map((finish) => (
                  <span key={finish}>
                    {finish}
                  </span>
                ))}
              </div>

            </div>
          )}

          {/* VERIFIED REVIEWS */}

          {product.reviews &&
            product.reviews.rating !== null && (
              <div className="detail-rating">

                <span className="rating-star">★</span>

                <span>
                  {product.reviews.rating.toFixed(1)} / 5
                </span>

                {product.reviews.count !== null && (
                  <span>
                    ({product.reviews.count} reviews)
                  </span>
                )}

                <small>
                  {product.reviews.source}
                </small>

              </div>
          )}

          {/* EXCLUSIVE DISCOUNT */}

          {product.discountCode && (
            <div className="detail-discount">

              <span>Exclusively for our clients</span>

              {product.discountLabel && (
                <p>{product.discountLabel}</p>
              )}

              <p>
                Code: <strong>{product.discountCode}</strong>
              </p>

            </div>
          )}

          {/* ORDER BUTTON */}

          {preview ? (
            <div className="detail-order preview-order">
              Discover &amp; Order Direct
              <span>↗</span>
            </div>
          ) : (
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="detail-order"
            >
              {isAmazon ? 'Discover on Amazon' : 'Discover & Order Direct'}
              <span>↗</span>
            </a>
          )}

          {/* ORDER INFORMATION */}

          {preview ? (
            <>
              <p className="detail-order-note">
                Manufacturer preview — not available
                for purchase.
              </p>

              <p className="detail-affiliate-note">
                <Link to="/policy/partnerships">
                  Interested in becoming a VIDARA partner?
                </Link>
              </p>
            </>
          ) : (
            <>
              <p className="detail-order-note">
  {isAmazon
    ? 'Available through Amazon. Current pricing, availability and delivery are confirmed by the seller.'
    : `Available directly through ${product.manufacturer}. Current pricing, availability and delivery terms are confirmed by the manufacturer.`}
</p>

<p className="detail-affiliate-note">
  {isAmazon
    ? 'As an Amazon Associate I earn from qualifying purchases.'
    : 'VIDARA may earn a commission from qualifying purchases made through our links.'}
</p>
            </>
          )}

        </div>
      </section>

      {/* PRODUCT SPECIFICATIONS */}

      {details.length > 0 && (
        <section className="detail-specifications">

          <div className="selection-heading">
            <span />
            <h2>The Details</h2>
            <span />
          </div>

          <div className="selection-ornament">
            ◇
          </div>

          <dl className="specification-list">

            {details.map((spec, index) => (
              <div
                className="specification-row"
                key={`${spec.label}-${index}`}
              >
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}

          </dl>

        </section>
      )}

      {/* RELATED PRODUCTS */}

      {!preview && relatedProducts.length > 0 && (
        <section className="detail-related">

          <div className="selection-heading">
            <span />
            <h2>Also Consider</h2>
            <span />
          </div>

          <div className="selection-ornament">
            ◇
          </div>

          <div className="showroom-product-grid">

            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="showroom-product"
              >

                <div className="showroom-product-image">

                  {item.images[0] ? (
  <img
    src={item.images[0]}
    alt={item.name}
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

                </div>

                <div className="showroom-product-caption">

                  <span className="product-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.manufacturer}</p>

                </div>

              </Link>
            ))}

          </div>

        </section>
      )}

      {/* SHARED FOOTER */}

      <Footer />

    </main>
  );
}
