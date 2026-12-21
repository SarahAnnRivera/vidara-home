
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

// VIDARA — 25 draft Amazon Associates selections (19 Dec 2026).
// Links copied in the order supplied by Sarah; tracking and landing variants require Link Checker verification.
// Draft only: images are deliberately empty pending authorized imagery.
// Use a neutral placeholder / hide carousel when images.length === 0.
// manufacturerUrl may be a brand/collection page; empty means not independently verified.
// Hide the manufacturer link when empty. Use affiliateProductUrl for View on Amazon.
// No static Amazon prices, availability, ratings or customer review content.
// Add the required Amazon Associate disclosure before deploying.
// Do not insert this draft into a live deployment until image permissions and link checks are complete.

// DINE

{
  "id": "le-creuset-signature-9-piece-sea-salt",
  "collection": "dine",
  "category": "COOKWARE",
  "name": "Signature 9-Piece Cookware Set — Sea Salt",
  "manufacturer": "Le Creuset",
  "price": "Check price on Amazon",
  "description": "Soft sea-green enamel brings a quiet wash of color to a considered kitchen. A coordinated cast-iron collection for everyday cooking and gathering around the table.",
  "images": [],
  "materials": [
    "Enameled cast iron"
  ],
  "finishes": [
    "Sea Salt"
  ],
  "specifications": [
    {
      "label": "Pieces",
      "value": "9 (including lids)"
    },
    {
      "label": "Round Dutch oven",
      "value": "5.5 qt"
    },
    {
      "label": "Oval Dutch oven",
      "value": "6.75 qt"
    },
    {
      "label": "Braiser",
      "value": "3.5 qt"
    },
    {
      "label": "Saucepan",
      "value": "1.75 qt"
    },
    {
      "label": "Skillet",
      "value": "10.25 in"
    }
  ],
  "manufacturerUrl": "https://www.lecreuset.com/signature-9-piece-cookware-set-sea-salt/US00188000717512.html",
  "affiliateProductUrl": "https://link.amazon/B07NIes42",
  "featured": false
},

{
  "id": "caraway-deluxe-16-piece-cream",
  "collection": "dine",
  "category": "COOKWARE",
  "name": "Deluxe 16-Piece Ceramic Cookware Set — Cream",
  "manufacturer": "Caraway",
  "price": "Check price on Amazon",
  "description": "A coordinated cream-toned cookware collection with a clean contemporary silhouette. Includes a range of pots and pans alongside lids and kitchen storage.",
  "images": [],
  "materials": [
    "Ceramic nonstick coating"
  ],
  "finishes": [
    "Cream"
  ],
  "specifications": [
    {
      "label": "Pieces",
      "value": "16"
    },
    {
      "label": "Cooking surface",
      "value": "Nonstick ceramic"
    },
    {
      "label": "Cooktop compatibility",
      "value": "All stovetops, per listing"
    },
    {
      "label": "Storage",
      "value": "Organizers included"
    }
  ],
  "manufacturerUrl": "https://www.carawayhome.com/products/deluxe-cookware-set?Color=Cream&color=cream",
  "affiliateProductUrl": "https://link.amazon/B00pDkOK5",
  "featured": false
},

{
  "id": "coaster-florence-extension-table",
  "collection": "dine",
  "category": "DINING TABLES",
  "name": "Florence Extension Dining Table",
  "manufacturer": "Coaster Fine Furniture",
  "price": "Check price on Amazon",
  "description": "A substantial double-pedestal table with the character of traditional European farmhouse dining. Two removable leaves allow its generous proportions to adapt to gatherings.",
  "images": [],
  "finishes": [
    "Rustic Honey"
  ],
  "specifications": [
    {
      "label": "Model",
      "value": "180201"
    },
    {
      "label": "Length",
      "value": "94–126 in"
    },
    {
      "label": "Extension leaves",
      "value": "Two 16 in removable leaves"
    },
    {
      "label": "Base",
      "value": "Double-pedestal trestle"
    }
  ],
  "manufacturerUrl": "https://www.coasterfurniture.com/shop/product?itemNo=180201",
  "affiliateProductUrl": "https://link.amazon/B07PYT6GK",
  "featured": false
},

{
  "id": "dm-furniture-reclaimed-round-table",
  "collection": "dine",
  "category": "DINING TABLES",
  "name": "Reclaimed Wood Round Dining Table",
  "manufacturer": "DM Furniture",
  "price": "Check price on Amazon",
  "description": "A round pedestal table with the warmth and grain variation of reclaimed wood. Its compact, sociable shape lends itself to intimate dining spaces.",
  "images": [],
  "materials": [
    "Reclaimed elm",
    "Reclaimed pine"
  ],
  "finishes": [
    "Brown"
  ],
  "specifications": [
    {
      "label": "Diameter",
      "value": "47 in"
    },
    {
      "label": "Seating",
      "value": "4–6, per listing"
    },
    {
      "label": "Top",
      "value": "Reclaimed elm"
    },
    {
      "label": "Base",
      "value": "Reclaimed pine pedestal"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B04YCPpbW",
  "featured": false
},

{
  "id": "dreamsidea-swivel-barrel-dining-chairs-green",
  "collection": "dine",
  "category": "DINING CHAIRS",
  "name": "Swivel Barrel Dining Chairs — Set of Six",
  "manufacturer": "DREAMSIDEA",
  "price": "Check price on Amazon",
  "description": "Curved upholstered forms introduce a soft, contemporary rhythm around a dining table. Deep green chenille complements traditional wood and understated neutrals.",
  "images": [],
  "materials": [
    "Chenille",
    "Wood",
    "Metal"
  ],
  "finishes": [
    "Green"
  ],
  "specifications": [
    {
      "label": "Quantity",
      "value": "6 chairs"
    },
    {
      "label": "Upholstery",
      "value": "Chenille"
    },
    {
      "label": "Frame",
      "value": "Solid wood"
    },
    {
      "label": "Base",
      "value": "Metal swivel base"
    },
    {
      "label": "Storage",
      "value": "Integrated"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B06hIvE89",
  "featured": false
},

{
  "id": "christopher-knight-yone-dining-chairs",
  "collection": "dine",
  "category": "DINING CHAIRS",
  "name": "Yone Cane Dining Chairs — Set of Two",
  "manufacturer": "Christopher Knight Home",
  "price": "Check price on Amazon",
  "description": "Cane webbing, softly upholstered seats and a warm brown frame create a light, classic silhouette. A natural partner for reclaimed-wood dining pieces.",
  "images": [],
  "materials": [
    "Rubberwood",
    "Cane webbing",
    "Fabric"
  ],
  "finishes": [
    "Beige / Brown"
  ],
  "specifications": [
    {
      "label": "Quantity",
      "value": "2 chairs"
    },
    {
      "label": "Frame",
      "value": "Rubberwood"
    },
    {
      "label": "Back",
      "value": "Cane webbing"
    },
    {
      "label": "Upholstery",
      "value": "Fabric"
    }
  ],
  "manufacturerUrl": "https://www.christopherknightbrands.com/christopher-knight-home-products",
  "affiliateProductUrl": "https://link.amazon/B00eQwi9z",
  "featured": false
},

{
  "id": "ultimate-pour-travel-bartender-kit",
  "collection": "dine",
  "category": "BARWARE",
  "name": "Professional Traveling Bartender Kit",
  "manufacturer": "ULTIMATE POUR",
  "price": "Check price on Amazon",
  "description": "A vintage-inspired waxed canvas roll gathers mixology essentials into a portable set. Its practical, handsome presentation suits a well-appointed home bar.",
  "images": [],
  "materials": [
    "Waxed canvas",
    "Stainless steel"
  ],
  "finishes": [
    "Brown"
  ],
  "specifications": [
    {
      "label": "Tools",
      "value": "24-piece kit, per listing"
    },
    {
      "label": "Shaker capacity",
      "value": "18 / 28 oz Boston shaker tins"
    },
    {
      "label": "Storage",
      "value": "Waxed canvas roll bag"
    },
    {
      "label": "Accessories",
      "value": "Recipe cards and cocktail almanac, per listing"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B0dYL16Ys",
  "featured": false
},

{
  "id": "amerlife-burl-buffet-sideboard",
  "collection": "dine",
  "category": "SIDEBOARDS",
  "name": "60-Inch High-Gloss Burl Buffet Sideboard",
  "manufacturer": "AMERLIFE",
  "price": "Check price on Amazon",
  "description": "Rich burl-patterned surfaces and retro ring handles bring a collected, vintage sensibility to dining storage. The broad top can serve as a coffee or cocktail station.",
  "images": [],
  "finishes": [
    "Brown"
  ],
  "specifications": [
    {
      "label": "Width",
      "value": "60 in"
    },
    {
      "label": "Storage",
      "value": "Cabinet compartments and drawers"
    },
    {
      "label": "Finish",
      "value": "High-gloss burl effect"
    }
  ],
  "manufacturerUrl": "https://amerlifehome.com/products/orlando-60-high-gloss-buffet-cabinet",
  "affiliateProductUrl": "https://link.amazon/B03to30rX",
  "featured": false
},

// LIVE

{
  "id": "poly-bark-essex-leather-sofa",
  "collection": "live",
  "category": "SOFAS",
  "name": "Essex 89-Inch Leather Sofa — Cognac Tan",
  "manufacturer": "POLY & BARK",
  "price": "Check price on Amazon",
  "description": "A tailored tufted sofa with rich cognac leather and a strong architectural profile. Its warm tones ground a living room with vintage character.",
  "images": [],
  "materials": [
    "Full-grain leather",
    "Wood"
  ],
  "finishes": [
    "Cognac Tan"
  ],
  "specifications": [
    {
      "label": "Width",
      "value": "89 in"
    },
    {
      "label": "Upholstery",
      "value": "Full-grain Italian-tanned leather"
    },
    {
      "label": "Back",
      "value": "Tufted"
    },
    {
      "label": "Cushioning",
      "value": "Feather-down"
    },
    {
      "label": "Frame",
      "value": "Solid wood"
    }
  ],
  "manufacturerUrl": "https://www.polyandbark.com/products/essex-leather-sofa-cognac-tan?from_collection=sofas-sectionals",
  "affiliateProductUrl": "https://link.amazon/B03f84lUQ",
  "featured": false
},

{
  "id": "worthfurni-modular-cloud-sectional-beige",
  "collection": "live",
  "category": "SOFAS",
  "name": "111.4-Inch Modular Cloud Sectional",
  "manufacturer": "WorthFurni",
  "price": "Check price on Amazon",
  "description": "Low, generous proportions and soft beige chenille create an inviting place to unwind. Movable ottomans allow the seating arrangement to adapt to the room.",
  "images": [],
  "materials": [
    "Chenille"
  ],
  "finishes": [
    "Beige"
  ],
  "specifications": [
    {
      "label": "Width",
      "value": "111.4 in"
    },
    {
      "label": "Configuration",
      "value": "U-shaped modular sectional"
    },
    {
      "label": "Ottomans",
      "value": "2 movable ottomans"
    },
    {
      "label": "Upholstery",
      "value": "Chenille"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B0fBL3QWX",
  "featured": false
},

{
  "id": "williamspace-walnut-burl-coffee-table",
  "collection": "live",
  "category": "COFFEE TABLES",
  "name": "43.31-Inch Walnut Burl Coffee Table",
  "manufacturer": "WILLIAMSPACE",
  "price": "Check price on Amazon",
  "description": "A generous rectangular block with a recessed base and expressive burl grain. The low sculptural form makes a striking centerpiece for a neutral seating arrangement.",
  "images": [],
  "materials": [
    "Burl wood veneer"
  ],
  "finishes": [
    "Walnut Burl"
  ],
  "specifications": [
    {
      "label": "Width",
      "value": "43.31 in"
    },
    {
      "label": "Shape",
      "value": "Rectangle"
    },
    {
      "label": "Surface",
      "value": "Burl wood veneer"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B0dRKejIP",
  "featured": false
},

{
  "id": "yopeng-round-stone-look-coffee-table",
  "collection": "live",
  "category": "COFFEE TABLES",
  "name": "31.5-Inch Stone-Look Pedestal Coffee Table",
  "manufacturer": "YOPENG",
  "price": "Check price on Amazon",
  "description": "A rounded, pale stone-look surface and pedestal silhouette soften the lines of a contemporary living room. Its sculptural form pairs well with linen-toned upholstery.",
  "images": [],
  "finishes": [
    "Marble Effect"
  ],
  "specifications": [
    {
      "label": "Diameter",
      "value": "31.5 in"
    },
    {
      "label": "Shape",
      "value": "Round"
    },
    {
      "label": "Base",
      "value": "Pedestal"
    },
    {
      "label": "Surface",
      "value": "Faux marble / stone-look finish (not natural marble)"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/A0hwpL3RQ",
  "featured": false
},

{
  "id": "morden-fort-antique-gold-glass-coffee-table",
  "collection": "live",
  "category": "COFFEE TABLES",
  "name": "Antique Gold & Glass Coffee Table",
  "manufacturer": "Morden Fort",
  "price": "Check price on Amazon",
  "description": "An airy rectangular glass table framed by antique-gold metal. The hammered details bring a subtly aged finish without overpowering surrounding furniture.",
  "images": [],
  "materials": [
    "Tempered glass",
    "Metal"
  ],
  "finishes": [
    "Antique Gold"
  ],
  "specifications": [
    {
      "label": "Shape",
      "value": "Rectangle"
    },
    {
      "label": "Top",
      "value": "Tempered glass"
    },
    {
      "label": "Frame",
      "value": "Hand-hammered metal, per listing"
    }
  ],
  "manufacturerUrl": "https://mordenfort.com/",
  "affiliateProductUrl": "https://link.amazon/B04l1qbwo",
  "featured": false
},

{
  "id": "schweek-brown-vintage-washable-rug",
  "collection": "live",
  "category": "AREA RUGS",
  "name": "Vintage Floral Washable Area Rug",
  "manufacturer": "Schweek",
  "price": "Check price on Amazon",
  "description": "A subdued brown palette and distressed floral pattern evoke the character of an old-world rug. Its low-pile profile makes it a practical foundation for a lived-in room.",
  "images": [],
  "finishes": [
    "Brown"
  ],
  "specifications": [
    {
      "label": "Size",
      "value": "8 × 10 ft"
    },
    {
      "label": "Pile",
      "value": "Low pile"
    },
    {
      "label": "Care",
      "value": "Washable, per listing"
    },
    {
      "label": "Backing",
      "value": "Non-slip, per listing"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B02kQiWBQ",
  "featured": false
},

{
  "id": "qimh-chinoiserie-ceramic-table-lamps",
  "collection": "live",
  "category": "LIGHTING",
  "name": "22-Inch Chinoiserie Ceramic Lamps — Set of Two",
  "manufacturer": "QiMH",
  "price": "Check price on Amazon",
  "description": "Blue-and-white ceramic details, pale shades and gold-toned accents lend a restrained traditional touch. A coordinated pair for consoles or side tables.",
  "images": [],
  "materials": [
    "Ceramic"
  ],
  "finishes": [
    "Blue / White / Gold"
  ],
  "specifications": [
    {
      "label": "Quantity",
      "value": "2 lamps"
    },
    {
      "label": "Height",
      "value": "22 in"
    },
    {
      "label": "Base",
      "value": "Ceramic"
    },
    {
      "label": "Bulbs",
      "value": "LED bulbs included, per listing"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B02BjT5BG",
  "featured": false
},

{
  "id": "pokat-green-textured-table-lamps",
  "collection": "live",
  "category": "LIGHTING",
  "name": "24-Inch Textured Green Ceramic Lamps — Set of Two",
  "manufacturer": "PoKat",
  "price": "Check price on Amazon",
  "description": "Textured green ceramic bases and neutral shades introduce organic color and warmth to a room. Designed as a matching pair for a balanced arrangement.",
  "images": [],
  "materials": [
    "Ceramic"
  ],
  "finishes": [
    "Green"
  ],
  "specifications": [
    {
      "label": "Quantity",
      "value": "2 lamps"
    },
    {
      "label": "Height",
      "value": "24 in"
    },
    {
      "label": "Base",
      "value": "Ceramic"
    },
    {
      "label": "Design",
      "value": "Two-tone textured finish"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B0fDMjzlw",
  "featured": false
},

// RETREAT

{
  "id": "snmofi-queen-canopy-bed-brown",
  "collection": "retreat",
  "category": "BEDS",
  "name": "Queen Wood Canopy Bed",
  "manufacturer": "SNMOFI",
  "price": "Check price on Amazon",
  "description": "A streamlined four-poster silhouette with a warm brown finish. Its open canopy frames the sleeping space without weighing down the room.",
  "images": [],
  "materials": [
    "Wood"
  ],
  "finishes": [
    "Brown (Brown_1)"
  ],
  "specifications": [
    {
      "label": "Bed size",
      "value": "Queen"
    },
    {
      "label": "Style",
      "value": "Four-poster canopy"
    },
    {
      "label": "Support",
      "value": "Slats; no box spring needed, per listing"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B094eqlIc",
  "featured": false
},

{
  "id": "sha-cerlin-king-chenille-platform-bed",
  "collection": "retreat",
  "category": "BEDS",
  "name": "King Chenille Upholstered Platform Bed",
  "manufacturer": "SHA CERLIN",
  "price": "Check price on Amazon",
  "description": "Soft beige chenille and a shaped tall headboard bring an understated hotel-inspired finish to the bedroom. The platform design offers a simple, tailored foundation.",
  "images": [],
  "materials": [
    "Chenille"
  ],
  "finishes": [
    "Beige"
  ],
  "specifications": [
    {
      "label": "Bed size",
      "value": "King"
    },
    {
      "label": "Headboard height",
      "value": "Adjustable, 50.6–54.5 in"
    },
    {
      "label": "Upholstery",
      "value": "Chenille"
    },
    {
      "label": "Support",
      "value": "No box spring required, per listing"
    }
  ],
  "manufacturerUrl": "https://shacerlin.com/",
  "affiliateProductUrl": "https://link.amazon/B0hLH6s6P",
  "featured": false
},

{
  "id": "eliteset-curved-three-drawer-nightstands",
  "collection": "retreat",
  "category": "NIGHTSTANDS",
  "name": "Curved Three-Drawer Nightstands — Set of Two",
  "manufacturer": "EliteSet",
  "price": "Check price on Amazon",
  "description": "A rounded profile, expressive brown grain and slender metal handles give these bedside tables a softly vintage feel. Three drawers each keep personal essentials out of sight.",
  "images": [],
  "materials": [
    "Engineered wood",
    "Metal"
  ],
  "finishes": [
    "Brown wood-grain effect"
  ],
  "specifications": [
    {
      "label": "Quantity",
      "value": "2 nightstands"
    },
    {
      "label": "Height",
      "value": "26.7 in"
    },
    {
      "label": "Drawers",
      "value": "3 per nightstand"
    },
    {
      "label": "Construction",
      "value": "P2 engineered wooden board"
    },
    {
      "label": "Hardware",
      "value": "Metal handles"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B09v8olpH",
  "featured": false
},

{
  "id": "innod-fluted-walnut-nightstands",
  "collection": "retreat",
  "category": "NIGHTSTANDS",
  "name": "Fluted Nightstands — Set of Two",
  "manufacturer": "INNOD",
  "price": "Check price on Amazon",
  "description": "Fine vertical fluting and an open lower shelf give these walnut-toned nightstands a mid-century sensibility. A drawer provides concealed storage while leaving room for books or objects below.",
  "images": [],
  "finishes": [
    "Walnut Brown"
  ],
  "specifications": [
    {
      "label": "Quantity",
      "value": "2 nightstands"
    },
    {
      "label": "Storage",
      "value": "Drawer and open shelf"
    },
    {
      "label": "Front",
      "value": "Fluted detail"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B0jkS2Yq9",
  "featured": false
},

{
  "id": "loloi-margot-antique-sage-rug",
  "collection": "retreat",
  "category": "AREA RUGS",
  "name": "Margot CloudPile Rug — Antique / Sage",
  "manufacturer": "Loloi",
  "price": "Check price on Amazon",
  "description": "A softly faded pattern in antique and sage tones brings a collected feeling to the bedroom. The plush printed pile offers texture without an assertive color palette.",
  "images": [],
  "materials": [
    "Polyester pile",
    "Cotton/polyester backing"
  ],
  "finishes": [
    "Antique / Sage"
  ],
  "specifications": [
    {
      "label": "Model",
      "value": "MAT-01"
    },
    {
      "label": "Size",
      "value": "7 ft 6 in × 9 ft 6 in"
    },
    {
      "label": "Construction",
      "value": "Power-loomed, printed CloudPile"
    },
    {
      "label": "Pile",
      "value": "0.25 in"
    }
  ],
  "manufacturerUrl": "https://www.loloirugs.com/products/mat-01-antique-sage",
  "affiliateProductUrl": "https://link.amazon/B09PMxbiV",
  "featured": false
},

{
  "id": "decofy-63-fluted-nine-drawer-dresser",
  "collection": "retreat",
  "category": "DRESSERS",
  "name": "63-Inch Fluted Nine-Drawer Dresser",
  "manufacturer": "Decofy",
  "price": "Check price on Amazon",
  "description": "A broad walnut-toned dresser with softly rounded corners and vertical fluting. Its nine drawers offer room for an organized bedroom while metal handles provide a refined contrast.",
  "images": [],
  "finishes": [
    "Walnut"
  ],
  "specifications": [
    {
      "label": "Width",
      "value": "63 in"
    },
    {
      "label": "Drawers",
      "value": "9"
    },
    {
      "label": "Front",
      "value": "Fluted"
    },
    {
      "label": "Hardware",
      "value": "Metal handles"
    }
  ],
  "manufacturerUrl": "",
  "affiliateProductUrl": "https://link.amazon/B02PcW3vJ",
  "featured": false
},

{
  "id": "ashley-cabalynn-upholstered-bench",
  "collection": "retreat",
  "category": "BENCHES",
  "name": "Cabalynn 63-Inch Upholstered Bench",
  "manufacturer": "Signature Design by Ashley",
  "price": "Check price on Amazon",
  "description": "A simple wood-framed bench with oatmeal upholstery and an elongated profile. Originally designed for dining, it also makes a restrained end-of-bed seating option where dimensions allow.",
  "images": [],
  "materials": [
    "Hardwood solids",
    "MDF",
    "Fabric"
  ],
  "finishes": [
    "Oatmeal"
  ],
  "specifications": [
    {
      "label": "Width",
      "value": "63 in"
    },
    {
      "label": "Series",
      "value": "Cabalynn"
    },
    {
      "label": "Construction",
      "value": "Hardwood solids and MDF substrates"
    },
    {
      "label": "Seat",
      "value": "Upholstered"
    }
  ],
  "manufacturerUrl": "https://www.ashleyfurniture.com/p/cabalynn_63_dining_bench/D974-00.html?google_pla=true&region_id=564100",
  "affiliateProductUrl": "https://link.amazon/B04fbP8L9",
  "featured": false
},

{
  "id": "christopher-knight-vanie-ottoman-bench",
  "collection": "retreat",
  "category": "BENCHES",
  "name": "Vanie Chenille Ottoman Bench",
  "manufacturer": "Christopher Knight Home",
  "price": "Check price on Amazon",
  "description": "A generously curved ottoman bench in a muted khaki tone. The soft upholstery and rounded ends bring a sculptural accent to the foot of the bed.",
  "images": [],
  "materials": [
    "Chenille",
    "Rubberwood"
  ],
  "finishes": [
    "Khaki"
  ],
  "specifications": [
    {
      "label": "Upholstery",
      "value": "Chenille"
    },
    {
      "label": "Frame material",
      "value": "Rubberwood, per listing"
    },
    {
      "label": "Style",
      "value": "Upholstered ottoman bench"
    }
  ],
  "manufacturerUrl": "https://www.christopherknightbrands.com/christopher-knight-home-products",
  "affiliateProductUrl": "https://link.amazon/B0bgTMREV",
  "featured": false
},

{
  "id": "hiend-accents-provence-duvet-cover",
  "collection": "retreat",
  "category": "BEDDING",
  "name": "Provence Duvet Cover Set — Golden Yellow Victorian",
  "manufacturer": "HiEnd Accents",
  "price": "Check price on Amazon",
  "description": "An ornate vintage-inspired toile in warm gold tones brings the romance of a French country bedroom to layered bedding. A decorative duvet cover designed for a full or queen bed.",
  "images": [],
  "finishes": [
    "Golden Yellow Victorian"
  ],
  "specifications": [
    {
      "label": "Size",
      "value": "Full / Queen"
    },
    {
      "label": "Pattern",
      "value": "Golden Yellow Victorian toile"
    },
    {
      "label": "Closure",
      "value": "Zipper"
    },
    {
      "label": "Interior",
      "value": "Corner ties"
    },
    {
      "label": "Product type",
      "value": "Duvet cover set (check included pieces on retailer listing)"
    }
  ],
  "manufacturerUrl": "https://www.hiendaccents.com/collections/provence-collection",
  "affiliateProductUrl": "https://link.amazon/B01MpXnbV",
  "featured": false
},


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
