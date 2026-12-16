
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
  "price": "See manufacturer pricing",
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
// KOZYARD — EXPAND
{
  id: "kozyard-alexander",
  collection: "expand",
  category: "PAVILIONS",
  name: "Alexander Hardtop Pavilion",
  manufacturer: "Kozyard",
  price: "From $1,149.99",
  description: "An elegant outdoor pavilion with a double-tier galvanized steel roof and aluminum framework. Integrated drainage, privacy curtains and mosquito netting create a sheltered setting for outdoor dining and relaxed garden living.",

  images: [
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1012BRW-1.png?v=1761099335",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1212BRW-11.jpg?v=1761099640",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1216BRW-1.png?v=1761100099",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1012GRA-1_fccbdbd5-67d3-4ae8-9f06-db80d6774cee.png?v=1761099588",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1012BRW-2.png?v=1761099334",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1012BRW-6.png?v=1761099588",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZAHG1012BRW-8.png?v=1761099588"
  ],

  materials: [
    "Aluminum framework",
    "Galvanized steel roof"
  ],

  finishes: [
    "Brown",
    "Grey"
  ],

  specifications: [
    {
      label: "Available sizes",
      value: "10' x 12', 10' x 14', 12' x 12', 12' x 14', 12' x 16', 12' x 18', 12' x 20'"
    },
    {
      label: "Price range",
      value: "$1,149.99 – $1,949.99"
    },
    {
      label: "Installation",
      value: "Freestanding"
    },
    {
      label: "Roof",
      value: "Double-tier galvanized steel"
    },
    {
      label: "Drainage",
      value: "Integrated water gutters"
    },
    {
      label: "Privacy",
      value: "Curtains and mosquito netting included"
    },
    {
      label: "Accessories",
      value: "Integrated lamp hooks"
    }
  ],

  manufacturerUrl: "https://www.kozyard.com/products/kozyard-alexander-gazebo",

  affiliateUrl: "https://www.awin1.com/cread.php?awinmid=123048&awinaffid=3167888&ued=https%3A%2F%2Fwww.kozyard.com%2Fproducts%2Fkozyard-alexander-gazebo&platform=pl",

  affiliateProductUrl: "https://www.awin1.com/cread.php?awinmid=123048&awinaffid=3167888&ued=https%3A%2F%2Fwww.kozyard.com%2Fproducts%2Fkozyard-alexander-gazebo&platform=pl",

  featured: false
},
{
  id: "kozyard-rosana",
  collection: "expand",
  category: "PAVILIONS",
  name: "Rosana Garden Pavilion",
  manufacturer: "Kozyard",
  price: "$815.99",
  description: "An understated garden pavilion designed for intimate outdoor gatherings and shaded poolside relaxation. A powder-coated aluminum frame and integrated privacy curtains offer a comfortable retreat within the garden.",

  images: [
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/products/kzrhg1012-2n.jpg?v=1671193351",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/products/kzrhg1010-5n_1.jpg?v=1671193352",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/products/kzrhg1010-3n.jpg?v=1671193352",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/products/kzrhg1010-6n_1.jpg?v=1671193352",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/products/kzrhg1012-7.jpg?v=1671193352",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZRHG1010-4N.jpg?v=1761106008"
  ],

  materials: [
    "Aluminum framework",
    "Metal hardtop roof",
    "Powder-coated finish"
  ],

  finishes: [
    "Dark Brown"
  ],

  specifications: [
    {
      label: "Dimensions",
      value: "10' W x 12' D x 9.2' H"
    },
    {
      label: "Product weight",
      value: "270.6 lbs"
    },
    {
      label: "Installation",
      value: "Freestanding"
    },
    {
      label: "Roof",
      value: "Single-tier metal hardtop"
    },
    {
      label: "Manufacturer-rated wind speed",
      value: "40 mph"
    },
    {
      label: "Manufacturer-rated snow capacity",
      value: "2,500 lbs total"
    },
    {
      label: "Roof hanging capacity",
      value: "50 lbs across two hooks"
    },
    {
      label: "Privacy",
      value: "Privacy curtains and mosquito netting included"
    },
    {
      label: "Assembly",
      value: "Approximately 6–8 hours with 2 people"
    }
  ],

  manufacturerUrl: "https://www.kozyard.com/products/kozyard-rosana-10x12-hardtop-aluminum-permanent-gazebo-with-2-layer-sidewalls-rosana-10x12",

  affiliateUrl: "https://www.awin1.com/cread.php?awinmid=123048&awinaffid=3167888&ued=https%3A%2F%2Fwww.kozyard.com%2Fproducts%2Fkozyard-rosana-10x12-hardtop-aluminum-permanent-gazebo-with-2-layer-sidewalls-rosana-10x12&platform=pl",

  affiliateProductUrl: "https://www.awin1.com/cread.php?awinmid=123048&awinaffid=3167888&ued=https%3A%2F%2Fwww.kozyard.com%2Fproducts%2Fkozyard-rosana-10x12-hardtop-aluminum-permanent-gazebo-with-2-layer-sidewalls-rosana-10x12&platform=pl",

  featured: false
},

{
  id: "kozyard-apollo",
  collection: "expand",
  category: "PAVILIONS",
  name: "Apollo Wood-Finish Pavilion",
  manufacturer: "Kozyard",
  price: "$1,169.99",
  description: "The warmth of natural timber meets the practicality of aluminum in this architectural garden pavilion. A wood-grain framework, double-tier steel roof and discreet drainage system create an inviting setting for outdoor dining and entertaining.",

  images: [
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-0.jpg?v=1710745801",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-1.jpg?v=1710745801",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/products/kzphg1012-2.jpg?v=1710745801",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-2_07b9bc01-c65e-4387-b0f6-f2cc8ef5123e.jpg?v=1710745801",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-3_040e892d-59cf-480f-b73d-d5a8d89f658d.jpg?v=1710745801",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-4.jpg?v=1719828768",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-5.jpg?v=1719828768",
    "https://cdn.shopify.com/s/files/1/0683/0840/2471/files/KZPHG1012-7.jpg?v=1719828768"
  ],

  materials: [
    "Wood-effect aluminum framework",
    "Galvanized steel roof"
  ],

  finishes: [
    "Natural Wood Effect"
  ],

  specifications: [
    {
      label: "Dimensions",
      value: "10' x 12'"
    },
    {
      label: "Listed weight",
      value: "280 lbs"
    },
    {
      label: "Installation",
      value: "Freestanding"
    },
    {
      label: "Roof",
      value: "Double-tier galvanized steel"
    },
    {
      label: "Drainage",
      value: "Integrated water gutters"
    },
    {
      label: "Screening",
      value: "Mosquito netting"
    },
    {
      label: "Curtain system",
      value: "Double-track system"
    }
  ],

  manufacturerUrl: "https://www.kozyard.com/products/apollo-10-ft-x-12-ft-wood-like-aluminum-hardtop-gazebo-with-galvanized-steel-roof-and-mosquito-net",

  affiliateUrl: "https://www.awin1.com/cread.php?awinmid=123048&awinaffid=3167888&ued=https%3A%2F%2Fwww.kozyard.com%2Fproducts%2Fapollo-10-ft-x-12-ft-wood-like-aluminum-hardtop-gazebo-with-galvanized-steel-roof-and-mosquito-net&platform=pl",

  affiliateProductUrl: "https://www.awin1.com/cread.php?awinmid=123048&awinaffid=3167888&ued=https%3A%2F%2Fwww.kozyard.com%2Fproducts%2Fapollo-10-ft-x-12-ft-wood-like-aluminum-hardtop-gazebo-with-galvanized-steel-roof-and-mosquito-net&platform=pl",

  featured: true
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
