
export const contactEmail = 'contact@vidarahome.com';

export const partnershipEmail = 'partnerships@vidarahome.com';

export const policies = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'Your privacy matters.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'VIDARA does not require visitors to create an account or submit payment information. If you contact us by email, we may receive your name, email address and any information you choose to provide.',
      },
      {
        heading: 'Website Technology',
        body: 'Our hosting providers may process technical information such as IP addresses, browser information and website requests to operate and secure the website.',
      },
      {
        heading: 'Affiliate Links',
        body: 'Links to manufacturers and affiliate networks may use cookies or other tracking technologies to attribute referrals and qualifying purchases. These third parties operate under their own privacy policies.',
      },
      {
        heading: 'Use of Information',
        body: 'Information provided directly to VIDARA may be used to respond to inquiries, manage business relationships and maintain our services.',
      },
      {
        heading: 'Third-Party Websites',
        body: 'VIDARA is not responsible for the privacy practices of external websites. We encourage visitors to review the applicable privacy policies before providing personal information.',
      },
      {
        heading: 'Privacy Inquiries',
        body: 'Please contact us with questions concerning your personal information or applicable privacy rights.',
      },
    ],
  },

  {
    id: 'terms',
    title: 'Terms of Use',
    subtitle: 'Understanding the VIDARA experience.',
    sections: [
      {
        heading: 'Our Role',
        body: 'VIDARA is an independent curated product discovery platform. We introduce visitors to selected manufacturers and retailers. VIDARA does not directly sell, manufacture, ship or install the products presented on this website.',
      },
      {
        heading: 'Product Information',
        body: 'We aim to present accurate product descriptions, specifications and pricing. However, product details, availability, finishes and prices may change. Please confirm all information directly with the manufacturer before purchasing.',
      },
      {
        heading: 'Purchases and Fulfillment',
        body: 'Purchases are completed directly through third-party manufacturers or retailers. Payment, shipping, installation, returns, refunds and warranties are governed by the terms of the respective seller.',
      },
      {
        heading: 'Editorial Imagery',
        body: 'VIDARA may use illustrative or AI-generated interior imagery for editorial inspiration. Such imagery does not necessarily depict actual properties, available products or manufacturer installations.',
      },
      {
        heading: 'Intellectual Property',
        body: 'VIDARA branding and original editorial content may not be reproduced without permission, except as permitted by applicable law. Third-party trademarks and product imagery remain subject to the rights of their respective owners.',
      },
      {
        heading: 'External Websites',
        body: 'Links to external websites are provided for convenience and product discovery. VIDARA does not control their content, availability or commercial practices.',
      },
      {
        heading: 'Changes to These Terms',
        body: 'These terms may be updated as our website and services evolve.',
      },
    ],
  },

  {
    id: 'affiliate',
    title: 'Affiliate Disclosure',
    subtitle: 'Transparency in every selection.',
    sections: [
      {
        heading: 'Our Affiliate Relationships',
        body: 'VIDARA may participate in affiliate marketing programs and earn a commission when visitors make qualifying purchases through certain links on our website.',
      },
      {
        heading: 'Your Purchase',
        body: 'Affiliate commissions are generally paid by the participating manufacturer or retailer. Your purchase is completed directly with that business, subject to its pricing and terms.',
      },
      {
        heading: 'Our Selection',
        body: 'VIDARA considers design, functionality, materials and suitability for the considered home when selecting products. Commercial relationships may also influence which products are included or featured.',
      },
      {
        heading: 'Manufacturer Relationships',
        body: 'The inclusion of a product does not imply an exclusive partnership, authorized dealership or independent product testing unless explicitly stated.',
      },
      {
        heading: 'Offers and Promotions',
        body: 'Any promotional codes or exclusive offers are subject to manufacturer terms, eligibility and availability.',
      },
    ],
  },

  {
    id: 'partnerships',
    title: 'Become a VIDARA Partner',
    subtitle: 'Exceptional products deserve exceptional presentation.',
    sections: [
      {
        heading: 'An Invitation',
        body: 'VIDARA brings together thoughtfully selected furnishings, architectural pieces and exceptional products for the art of living well. We welcome relationships with manufacturers whose collections complement our design philosophy.',
      },
      {
        heading: 'Our Collections',
        body: 'From the well-appointed kitchen and gracious living room to private retreats and exceptional outdoor spaces, our seven collections offer a considered setting for distinctive products.',
      },
      {
        heading: 'Our Approach',
        body: 'Each selected product receives a dedicated presentation highlighting its design, materials, specifications and distinctive qualities, with clients connected directly to the manufacturer.',
      },
      {
        heading: 'Working Together',
        body: 'We welcome established affiliate programs, direct referral partnerships and conversations surrounding authorized retail relationships.',
      },
      {
        heading: 'Introduce Your Collection',
        body: 'We invite prospective partners to share their website, product collections, partnership opportunities and available marketing materials. We look forward to discovering what makes your brand exceptional.',
      },
    ],
  },

  {
    id: 'contact',
    title: 'Contact VIDARA',
    subtitle: 'We welcome your correspondence.',
    sections: [
      {
        heading: 'General Inquiries',
        body: 'For questions regarding VIDARA, our collections or our editorial selections, please contact us by email.',
      },
      {
        heading: 'Product Inquiries',
        body: 'For specific questions concerning pricing, customization, availability, delivery or existing orders, please contact the relevant manufacturer directly.',
      },
      {
        heading: 'Business and Partnerships',
        body: 'Manufacturers, designers and prospective commercial partners are welcome to introduce their collections and partnership opportunities.',
      },
    ],
  },
];

export const getPolicyById = (id: string) =>
  policies.find((policy) => policy.id === id);
