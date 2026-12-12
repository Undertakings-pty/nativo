/**
 * Initial catalogue. Used by SeedService on first start (empty database)
 * and by `npm run db:sql` to regenerate ../database/02-seed.sql.
 */

export interface SeedCategory {
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
}

export interface SeedProduct {
  slug: string;
  sku: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  sizeLabel: string;
  visual: string;
  highlights: string[];
  ingredients: string;
  howToUse: string;
  stock: number;
  featured: boolean;
  category: string;
}

export const seedCategories: SeedCategory[] = [
  {
    slug: 'cabello',
    name: 'Cabello',
    description: 'Limpieza, tratamiento y peinado para todo tipo de cabello.',
    sortOrder: 1,
  },
  {
    slug: 'barba',
    name: 'Barba',
    description: 'Cuidado diario para barbas cortas y largas.',
    sortOrder: 2,
  },
  {
    slug: 'kits',
    name: 'Kits',
    description: 'Rutinas completas en una sola caja.',
    sortOrder: 3,
  },
];

export const seedProducts: SeedProduct[] = [
  {
    slug: 'shampoo-raiz-fuerte',
    sku: 'NTV-CAB-001',
    name: 'Shampoo Raíz Fuerte',
    tagline: 'Tratamiento anticaída con cafeína y biotina',
    description:
      'Fórmula diseñada para cabello que se debilita y se adelgaza. La cafeína y la niacinamida estimulan el cuero cabelludo mientras la biotina y el extracto de saw palmetto fortalecen la fibra desde la raíz. Limpia sin resecar y deja una sensación fresca que dura todo el día.',
    price: 24.9,
    compareAtPrice: null,
    sizeLabel: '250 ml',
    visual: 'bottle-moss',
    highlights: [
      'Fortalece el cabello frágil y propenso a quebrarse',
      'Cafeína 1 % + niacinamida 2 %',
      'Sin sulfatos agresivos ni parabenos',
      'Apto para uso diario',
    ],
    ingredients:
      'Agua, lauril glucósido, cafeína, niacinamida, biotina, extracto de saw palmetto (Serenoa serrulata), pantenol, aceite de romero, mentol, ácido cítrico, fragancia.',
    howToUse:
      'Aplica sobre el cabello húmedo y masajea el cuero cabelludo durante 2 minutos. Deja actuar 1 minuto más y enjuaga. Úsalo a diario durante al menos 8 semanas para ver resultados.',
    stock: 120,
    featured: true,
    category: 'cabello',
  },
  {
    slug: 'shampoo-diario',
    sku: 'NTV-CAB-002',
    name: 'Shampoo Diario',
    tagline: 'Limpieza equilibrada para todos los días',
    description:
      'Un shampoo honesto: limpia el exceso de grasa y los residuos de producto sin quitarle al cabello su hidratación natural. Notas de cedro y bergamota, espuma suave y un pH balanceado para el cuero cabelludo.',
    price: 14.9,
    compareAtPrice: null,
    sizeLabel: '350 ml',
    visual: 'bottle-bone',
    highlights: [
      'pH balanceado 5.5',
      'Aroma a cedro y bergamota',
      'Con aloe vera y pantenol',
      'Rinde hasta 2 meses',
    ],
    ingredients:
      'Agua, cocamidopropil betaína, decil glucósido, jugo de hoja de aloe vera, pantenol, glicerina, aceite esencial de cedro, aceite esencial de bergamota, ácido cítrico.',
    howToUse:
      'Aplica una pequeña cantidad sobre el cabello mojado, forma espuma y enjuaga. Repite si usas productos de peinado.',
    stock: 200,
    featured: false,
    category: 'cabello',
  },
  {
    slug: 'cera-mate',
    sku: 'NTV-CAB-003',
    name: 'Cera Mate',
    tagline: 'Fijación media, acabado natural',
    description:
      'Textura flexible que se trabaja con los dedos y se puede re-peinar durante el día. Acabado mate, sin brillo ni sensación pegajosa. Se retira fácilmente con agua.',
    price: 12.9,
    compareAtPrice: null,
    sizeLabel: '85 g',
    visual: 'tin',
    highlights: [
      'Fijación media y re-peinable',
      'Acabado mate sin brillo',
      'Base acuosa, se retira con agua',
      'Con cera de abeja y arcilla',
    ],
    ingredients:
      'Agua, cera de abeja, caolín, glicerina, lanolina, alcohol cetearílico, aceite de jojoba, fragancia.',
    howToUse:
      'Calienta una porción del tamaño de una arveja entre las manos y distribúyela sobre el cabello seco o ligeramente húmedo. Peina con los dedos.',
    stock: 150,
    featured: true,
    category: 'cabello',
  },
  {
    slug: 'kit-barba',
    sku: 'NTV-BAR-001',
    name: 'Kit para Barba',
    tagline: 'Aceite, bálsamo, peine y tijeras',
    description:
      'Todo lo necesario para una barba suave y definida. El aceite hidrata la piel de debajo, el bálsamo controla el volumen, el peine de madera desenreda sin estática y las tijeras de acero te permiten perfilar en casa.',
    price: 39.9,
    compareAtPrice: 47.9,
    sizeLabel: '4 piezas',
    visual: 'beard-kit',
    highlights: [
      'Aceite para barba 30 ml',
      'Bálsamo de karité 60 g',
      'Peine de madera de peral',
      'Tijeras de acero inoxidable',
    ],
    ingredients:
      'Aceite: aceite de argán, aceite de jojoba, vitamina E, aceite esencial de sándalo. Bálsamo: manteca de karité, cera de abeja, aceite de coco, aceite de argán.',
    howToUse:
      'Después de la ducha aplica 3–4 gotas de aceite y masajea hasta la piel. Termina con una pequeña cantidad de bálsamo y peina en la dirección del crecimiento.',
    stock: 60,
    featured: true,
    category: 'barba',
  },
  {
    slug: 'kit-aseo-personal',
    sku: 'NTV-KIT-001',
    name: 'Kit de Aseo Personal',
    tagline: 'La rutina completa en un neceser',
    description:
      'Gel de baño, crema facial, desodorante y shampoo diario en tamaño completo, dentro de un neceser de lona encerada que resiste agua y viajes. Ideal para empezar una rutina o para regalar.',
    price: 49.9,
    compareAtPrice: 59.9,
    sizeLabel: '5 piezas',
    visual: 'kit-box',
    highlights: [
      'Gel de baño 300 ml',
      'Crema facial hidratante 50 ml',
      'Desodorante sin aluminio 75 g',
      'Shampoo Diario 350 ml + neceser de lona',
    ],
    ingredients:
      'Consulta la etiqueta de cada producto incluido. Todas las fórmulas están libres de parabenos y no se prueban en animales.',
    howToUse:
      'Mañana: gel de baño, shampoo, desodorante y crema facial sobre la piel limpia. Noche: repite la crema facial.',
    stock: 80,
    featured: true,
    category: 'kits',
  },
];
