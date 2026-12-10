export type ProductDepartment = "Masculino" | "Feminino";

export type ProductCategory =
  | "Masculino"
  | "Feminino"
  | "Alfaiataria"
  | "Vestidos"
  | "Camisas";

export type SizeOption = "PP" | "P" | "M" | "G" | "GG";

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  department: ProductDepartment;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  installments: number;
  badge?: "NOVO" | "OFERTA" | "DESTAQUE";
  image: string;
  alt: string;
  fabric: string;
  fitNote: string;
  description: string;
  colors: ColorVariant[];
  sizes: SizeOption[];
  featured: boolean;
  isNew?: boolean;
  onSale?: boolean;
  topRated?: boolean;
}

export const STORE_CONFIG = {
  name: "Loja Oficial",
  subtitle: "Moda Masculina & Feminina",
  city: "Centro — Atendimento Presencial & Envio Rápido",
  hours: "Seg a Sáb, 09h às 19h",
  whatsappNumber: "5574999792305",
  whatsappDisplay: "(74) 99979-2305",
  email: "atendimento@catalogo.com.br",
  attendantName: "Atendente Online",
  instagramHandle: "@catalogo.oficial",
} as const;

export const CATEGORIES: ("Tudo" | ProductCategory)[] = [
  "Tudo",
  "Masculino",
  "Feminino",
  "Alfaiataria",
  "Vestidos",
  "Camisas",
];

export const ALL_SIZES: SizeOption[] = ["PP", "P", "M", "G", "GG"];

export const PRODUCTS: CatalogProduct[] = [
  {
    id: "blazer-cortta-carvao",
    sku: "CT-201",
    name: "Blazer Cortta Lã Fria",
    department: "Masculino",
    category: "Masculino",
    price: 589,
    originalPrice: 690,
    installments: 6,
    badge: "DESTAQUE",
    image: "/images/catalogo/menswear-blazer.jpg",
    alt: "Blazer masculino em lã fria grafite sobre gola alta preta",
    fabric: "Lã fria italiana com elastano",
    fitNote: "Corte slim estruturado com dois botões",
    description:
      "Nossa peça-desejo da temporada. Caimento impecável nos ombros, forro respirável em jacquard e bolsos com lapela discreta para compor looks do trabalho à noite.",
    colors: [
      { name: "Grafite Carvão", hex: "#38383A" },
      { name: "Preto Absoluto", hex: "#161616" },
      { name: "Azul Marinho", hex: "#1D2A3F" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    isNew: true,
    onSale: true,
    topRated: true,
  },
  {
    id: "vestido-midi-linho-brisa",
    sku: "CT-101",
    name: "Vestido Midi Linho Brisa",
    department: "Feminino",
    category: "Vestidos",
    price: 469,
    installments: 4,
    badge: "NOVO",
    image: "/images/catalogo/vestido-linho.jpg",
    alt: "Vestido midi em linho cru com decote limpo e faixa na cintura",
    fabric: "100% Linho lavado pré-encolhido",
    fitNote: "Modelagem acinturada com saia evasê leve",
    description:
      "Corte limpo que acompanha o movimento sem marcar. Possui forro em viscose respirável, bolsos laterais invisíveis e faixa removível.",
    colors: [
      { name: "Cru Natural", hex: "#E8E1D5" },
      { name: "Oliva Escuro", hex: "#3B4A3B" },
      { name: "Preto Carvão", hex: "#201F1D" },
    ],
    sizes: ["PP", "P", "M", "G", "GG"],
    featured: true,
    isNew: true,
    topRated: true,
  },
  {
    id: "blazer-alfaiataria-atelier",
    sku: "CT-204",
    name: "Blazer Alfaiataria Sálvia",
    department: "Feminino",
    category: "Alfaiataria",
    price: 549,
    originalPrice: 629,
    installments: 6,
    badge: "OFERTA",
    image: "/images/catalogo/blazer-alfaiataria.jpg",
    alt: "Blazer feminino de alfaiataria em tom oliva sálvia",
    fabric: "70% Linho, 30% Viscose encorpada",
    fitNote: "Ombro estruturado leve e caimento reto",
    description:
      "Peça-chave para transitar do escritório ao jantar. Lapela alongada, botões forrados no mesmo tecido e forro acetinado leve.",
    colors: [
      { name: "Sálvia Oliva", hex: "#68705F" },
      { name: "Aveia", hex: "#D6CEC0" },
      { name: "Grafite", hex: "#353533" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    onSale: true,
    topRated: true,
  },
  {
    id: "camisa-tricoline-sol",
    sku: "CT-308",
    name: "Camisa Tricoline Fio Egípcio",
    department: "Feminino",
    category: "Camisas",
    price: 329,
    installments: 3,
    badge: "NOVO",
    image: "/images/catalogo/camisa-tricoline.jpg",
    alt: "Camisa de tricoline branca com modelagem ampla e punhos alongados",
    fabric: "100% Algodão egípcio toque acetinado",
    fitNote: "Modelagem ampla confortável com fenda lateral",
    description:
      "Clássica sem rigidez. Punhos alongados com botões em madrepérola natural e vista coberta para acabamento minimalista.",
    colors: [
      { name: "Branco Giz", hex: "#F4F2EE" },
      { name: "Azul Névoa", hex: "#B9C9D6" },
      { name: "Areia", hex: "#D4C6B4" },
    ],
    sizes: ["PP", "P", "M", "G", "GG"],
    featured: true,
    isNew: true,
  },
  {
    id: "calca-pantalona-cafe",
    sku: "CT-412",
    name: "Calça Pantalona Cintura Alta",
    department: "Feminino",
    category: "Feminino",
    price: 379,
    originalPrice: 419,
    installments: 4,
    badge: "OFERTA",
    image: "/images/catalogo/calca-pantalona.jpg",
    alt: "Calça pantalona de cintura alta em tom café espresso com pregas frontais",
    fabric: "Alfaiataria fluida em viscose e linho",
    fitNote: "Cintura alta com duas pregas e barra alongada",
    description:
      "Alongamento imediato da silhueta com conforto térmico. Fechamento frontal invisível, bolsos faca profundos e caimento fluido.",
    colors: [
      { name: "Café Espresso", hex: "#46362E" },
      { name: "Marfim", hex: "#EBE5DA" },
      { name: "Preto", hex: "#191817" },
    ],
    sizes: ["PP", "P", "M", "G"],
    featured: true,
    onSale: true,
  },
  {
    id: "conjunto-linho-aveia",
    sku: "CT-219",
    name: "Conjunto Alfaiataria Aveia",
    department: "Feminino",
    category: "Alfaiataria",
    price: 890,
    installments: 6,
    badge: "NOVO",
    image: "/images/catalogo/hero-editorial.jpg",
    alt: "Conjunto contemporâneo de blazer em linho aveia e calça reta marfim",
    fabric: "Linho misto italiano respirável",
    fitNote: "Conjunto coordenado com opção de tamanhos distintos",
    description:
      "Nosso conjunto assinatura para eventos e reuniões. Você pode pedir tamanhos diferentes para a parte de cima e de baixo direto com a atendente.",
    colors: [
      { name: "Aveia & Marfim", hex: "#DDD5C7" },
      { name: "Tabaco", hex: "#5A4638" },
    ],
    sizes: ["P", "M", "G"],
    featured: true,
    isNew: true,
    topRated: true,
  },
  {
    id: "terno-slim-obsidian",
    sku: "CT-230",
    name: "Paletó Slim Obsidian",
    department: "Masculino",
    category: "Masculino",
    price: 749,
    originalPrice: 860,
    installments: 6,
    badge: "OFERTA",
    image: "/images/catalogo/hero-dark-fashion.jpg",
    alt: "Paletó masculino preto corte italiano com camisa branca",
    fabric: "Super 120 lã australiana",
    fitNote: "Modelagem italiana acinturada",
    description:
      "Corte de precisão com lapela estreita e acabamento interno pespontado. Ideal para eventos noturnos e ocasiões formais.",
    colors: [
      { name: "Preto Obsidian", hex: "#141414" },
      { name: "Chumbo", hex: "#2F3033" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    onSale: true,
    topRated: true,
  },
  {
    id: "chemise-tricoline-pima",
    sku: "CT-115",
    name: "Chemise Alongada Pima",
    department: "Feminino",
    category: "Camisas",
    price: 449,
    installments: 4,
    image: "/images/catalogo/camisa-tricoline.jpg",
    alt: "Chemise branca em algodão pima com botões em madrepérola",
    fabric: "100% Algodão pima respirável",
    fitNote: "Comprimento midi com fendas laterais discretas",
    description:
      "Versátil para usar solta ou marcada com cinto. Tecido encorpado de alta durabilidade que não fica transparente.",
    colors: [
      { name: "Branco Puro", hex: "#F7F6F2" },
      { name: "Verde Botânico", hex: "#284B3C" },
    ],
    sizes: ["PP", "P", "M", "G", "GG"],
    featured: false,
    isNew: true,
  },
];
