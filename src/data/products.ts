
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
