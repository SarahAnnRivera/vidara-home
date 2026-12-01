
export type CollectionId =
  | 'dine'
  | 'live'
  | 'retreat'
  | 'relax'
  | 'embrace'
  | 'invite'
  | 'expand';

export type Product = {
  id: string;
  collection: CollectionId;
  category: string;
  name: string;
  manufacturer: string;
  price: string;
  description: string;

  images: string[];

  materials?: string[];
  finishes?: string[];

  specifications: {
    label: string;
    value: string;
  }[];

  reviews?: {
    rating: number | null;
    count: number | null;
    source: string;
  };

  manufacturerUrl: string;
  affiliateUrl?: string;
  affiliateProductUrl?: string;

  discountCode?: string;
  discountLabel?: string;

  featured?: boolean;
};

export const products: Product[] = [

  // DINE

  // LIVE

  // RETREAT

  // RELAX

  // EMBRACE

  // INVITE

  // EXPAND
  // Hansø Home — EXPAND
// Draft Awin links and image permissions require verification before publication.
{
  "id": "hanso-pro-plus",
  "collection": "expand",
  "category": "PERGOLAS",
  "name": "Hansø PRO+ Manual Pergola",
  "manufacturer": "Hansø Home",
  "price": "From $3,060",
  "description": "A refined aluminum pergola with a hand-operated louvered roof, designed to bring adjustable shade and architectural definition to outdoor living spaces.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-1.webp?v=1781668840",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-2.webp?v=1781668840",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-3.webp?v=1781668840",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-4.webp?v=1781668840",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-5.webp?v=1781668841",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-7.webp?v=1781668841",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-10.webp?v=1781668842",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/Pro-new-9.webp?v=1781668842"
  ],
  "materials": [
    "6063-T5 aluminum",
    "Three-layer powder coating",
    "Reinforced aluminum baseplates"
  ],
  "finishes": [
    "Dark Gray",
    "White"
  ],
  "specifications": [
    {
      "label": "Available sizes",
      "value": "10' x 10', 10' x 13', 13' x 13', 13' x 19'"
    },
    {
      "label": "Installation",
      "value": "Freestanding, Wall Mounted"
    },
    {
      "label": "Roof operation",
      "value": "Manual hand crank"
    },
    {
      "label": "Manufacturer-rated wind speed",
      "value": "120 mph"
    },
    {
      "label": "Manufacturer-rated snow load",
      "value": "25 PSF"
    },
    {
      "label": "Warranty",
      "value": "10 years"
    }
  ],
  "manufacturerUrl": "https://hansohome.com/products/aluminum-pergola-kit",
  "affiliateUrl": "https://www.awin1.com/cread.php?awinmid=127787&awinaffid=3167888&ued=https%3A%2F%2Fhansohome.com%2Fproducts%2Faluminum-pergola-kit&platform=pl",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=127787&awinaffid=3167888&ued=https%3A%2F%2Fhansohome.com%2Fproducts%2Faluminum-pergola-kit&platform=pl",
  "featured": false
},

{
  "id": "hanso-horizon",
  "collection": "expand",
  "category": "PERGOLAS",
  "name": "Hansø Horizon Smart Pergola",
  "manufacturer": "Hansø Home",
  "price": "From $4,867",
  "description": "A contemporary outdoor structure with a motorized louvered roof, concealed drainage and integrated lighting. Smart-home controls allow the space to adapt throughout the day.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I1.webp?v=1778085634",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I2_1.webp?v=1778085637",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I3.webp?v=1778085640",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I4.webp?v=1778085644",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I5.webp?v=1778085647",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I6.webp?v=1778085650",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I7.webp?v=1778085652",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/I8.webp?v=1778085656"
  ],
  "materials": [
    "T6 aluminum",
    "AkzoNobel coating",
    "SUS304 stainless steel baseplates"
  ],
  "finishes": [
    "Dark Gray",
    "White"
  ],
  "specifications": [
    {
      "label": "Available sizes",
      "value": "10' x 10', 10' x 13', 10' x 19', 13' x 13', 13' x 19'"
    },
    {
      "label": "Installation",
      "value": "Freestanding, Wall Mounted"
    },
    {
      "label": "Roof operation",
      "value": "Phone, Alexa, Google Home or Apple HomeKit"
    },
    {
      "label": "Manufacturer-rated wind speed",
      "value": "165 mph (louvers closed)"
    },
    {
      "label": "Manufacturer-rated snow load",
      "value": "60 PSF"
    },
    {
      "label": "Warranty",
      "value": "10 years"
    },
    {
      "label": "Lighting",
      "value": "Integrated dual-color LED"
    },
    {
      "label": "Drainage",
      "value": "Concealed integrated gutters"
    },
    {
      "label": "Rain sensor",
      "value": "Optional"
    }
  ],
  "manufacturerUrl": "https://hansohome.com/products/hanso-horizon-pergola",
  "affiliateUrl": "https://www.awin1.com/cread.php?awinmid=127787&awinaffid=3167888&ued=https%3A%2F%2Fhansohome.com%2Fproducts%2Fhanso-horizon-pergola&platform=pl",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=127787&awinaffid=3167888&ued=https%3A%2F%2Fhansohome.com%2Fproducts%2Fhanso-horizon-pergola&platform=pl",
  "featured": false
},

{
  "id": "hanso-apex",
  "collection": "expand",
  "category": "PERGOLAS",
  "name": "Hansø Apex Pergola",
  "manufacturer": "Hansø Home",
  "price": "From $11,950",
  "description": "A substantial architectural pergola with reinforced aluminum profiles, rubber-sealed louvers, integrated lighting and discreet drainage. Designed for considered outdoor living in a range of climates.",
  "images": [
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-1.webp?v=1786350271",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-2.webp?v=1786350275",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-11.webp?v=1786350279",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-5.webp?v=1786350283",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-10.webp?v=1786350287",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-4.webp?v=1786350290",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-13.webp?v=1786350293",
    "https://cdn.shopify.com/s/files/1/0605/1810/5319/files/apex-new-9.webp?v=1786350297"
  ],
  "materials": [
    "T6 aluminum",
    "AkzoNobel coating",
    "SUS304 stainless steel baseplates"
  ],
  "finishes": [
    "Dark Gray",
    "White",
    "Matte Black"
  ],
  "specifications": [
    {
      "label": "Available sizes",
      "value": "10' x 10', 10' x 13', 10' x 16', 10' x 19', 10' x 26', 12' x 16', 12' x 19', 13' x 13', 13' x 16', 13' x 19', 13' x 23', 13' x 26'"
    },
    {
      "label": "Installation",
      "value": "Freestanding, Wall Mounted"
    },
    {
      "label": "Roof operation",
      "value": "Phone, Alexa, Google Home or Apple HomeKit"
    },
    {
      "label": "Manufacturer-rated wind speed",
      "value": "167 mph (louvers closed)"
    },
    {
      "label": "Manufacturer-rated snow load",
      "value": "65 PSF"
    },
    {
      "label": "Warranty",
      "value": "10 years"
    },
    {
      "label": "Lighting",
      "value": "Integrated dual-color LED"
    },
    {
      "label": "Drainage",
      "value": "Concealed integrated gutters"
    },
    {
      "label": "Rain sensor",
      "value": "Optional"
    }
  ],
  "manufacturerUrl": "https://hansohome.com/products/hanso-apex-pergola",
  "affiliateUrl": "https://www.awin1.com/cread.php?awinmid=127787&awinaffid=3167888&ued=https%3A%2F%2Fhansohome.com%2Fproducts%2Fhanso-apex-pergola&platform=pl",
  "affiliateProductUrl": "https://www.awin1.com/cread.php?awinmid=127787&awinaffid=3167888&ued=https%3A%2F%2Fhansohome.com%2Fproducts%2Fhanso-apex-pergola&platform=pl",
  "featured": true
},


];

export const getProductsByCollection = (
  collection: string
) =>
  products.filter(
    (product) => product.collection === collection
  );

export const getProductById = (id: string) =>
  products.find((product) => product.id === id);

export const getFeaturedProducts = () =>
  products.filter((product) => product.featured);
