export interface CatalogProduct {
    slug: string;
    name: string;
    description: string;
    image: string;
    category: "Cercas" | "Portões" | "Telas";
    material: "Alumínio" | "Inox" | "Nylon";
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
    {
        slug: "cerca-16mm",
        name: "Cerca 16mm",
        description: "Leve, removível e integrada ao ambiente.",
        image: "/imgs/catalog-16mm.jpg",
        category: "Cercas",
        material: "Alumínio",
    },
    {
        slug: "cerca-32mm",
        name: "Cerca 32 mm",
        description: "Acabamento premium com alta durabilidade.",
        image: "/imgs/catalog-32mm.jpg",
        category: "Cercas",
        material: "Inox",
    },
    {
        slug: "poste-solido-28-5mm",
        name: "Poste Sólido 28,5 mm",
        description: "Acesso prático com controle e segurança.",
        image: "/imgs/catalog-poste-solido.jpg",
        category: "Cercas",
        material: "Alumínio",
    },
    {
        slug: "portao-automatico",
        name: "Portão automático",
        description: "Escolha este produto para compor o seu projeto.",
        image: "/imgs/catalog-portao-automatico.jpg",
        category: "Portões",
        material: "Alumínio",
    },
    {
        slug: "portao-manual",
        name: "Portão manual",
        description: "Escolha este produto para compor o seu projeto.",
        image: "/imgs/catalog-portao-manual.jpg",
        category: "Portões",
        material: "Inox",
    },
    {
        slug: "acesso-simples",
        name: "Acesso simples",
        description: "Escolha este produto para compor o seu projeto.",
        image: "/imgs/catalog-acesso-simples.jpg",
        category: "Portões",
        material: "Alumínio",
    },
    {
        slug: "portao-retratil",
        name: "Portão retrátil",
        description: "Escolha este produto para compor o seu projeto.",
        image: "/imgs/catalog-portao-retratil.jpg",
        category: "Portões",
        material: "Alumínio",
    },
];

export const CATALOG_CATEGORIES = ["Todos os produtos", "Cercas", "Portões", "Telas"] as const;
export const CATALOG_MATERIALS = ["Alumínio", "Inox", "Nylon"] as const;
export const CATALOG_SORT_OPTIONS = ["Ordem do catálogo", "Nome (A–Z)"] as const;

export const PRODUCT_DETAIL = {
    slug: "cerca-poste-em-aluminio",
    badge: "Cercas para piscinas",
    eyebrow: "Proteção para o seu espaço",
    name: "Cerca Poste em Alumínio",
    description:
        "Leve, removível e integrada ao ambiente. Uma solução para delimitar a área da piscina sem abrir mão da elegância do seu espaço.",
    highlights: ["Removível", "Proteção UV", "Instalação especializada"],
    warranty: "Garantia • confirmar no orçamento",
    price: "Sob orçamento",
    priceNote: "Valor e especificações definidos conforme o seu projeto.",
    note: "Proteção UV, instalação e condições de garantia: confirme a configuração e os termos no orçamento.",
    mainImage: "/imgs/detail-main.jpg",
    images: [
        { src: "/imgs/detail-thumb-1.jpg", caption: "Visão do ambiente" },
        { src: "/imgs/detail-thumb-2.jpg", caption: "Detalhe do acabamento" },
        { src: "/imgs/detail-thumb-3.jpg", caption: "Integração ao espaço" },
        { src: "/imgs/detail-thumb-4.jpg", caption: "Vista lateral" },
    ],
    specs: [
        ["Material", "Alumínio. Demais componentes: confirmar no orçamento."],
        ["Altura e dimensões", "A confirmar conforme as medidas do seu projeto."],
        ["Tela / fechamento", "Configuração e composição a confirmar no orçamento."],
        ["Cores e acabamento", "Opções disponíveis a confirmar no orçamento."],
        ["Instalação", "Avaliação do local e condições a confirmar no orçamento."],
        ["Garantia", "Prazo, cobertura e condições a confirmar no orçamento."],
    ],
    specImage: "/imgs/detail-main.jpg",
    specCaption:
        "Detalhe visual do poste e do fechamento. Configuração final a confirmar no orçamento.",
    specNote:
        "Envie as medidas e fotos do local para confirmar a solução, os materiais e as condições de fornecimento.",
    faq: [
        {
            question: "A Cerca Poste em Alumínio é removível?",
            answer: "Sim, a solução é descrita como removível. A equipe orienta sobre a remoção e confirma as condições de instalação para o seu espaço.",
        },
        {
            question: "Quais medidas e cores estão disponíveis?",
            answer: "Altura, dimensões, cores e acabamento serão confirmados no orçamento, conforme a configuração adequada ao seu projeto.",
        },
        {
            question: "Como funciona a instalação?",
            answer: "A instalação especializada é definida a partir da avaliação do local. Envie fotos e medidas para confirmar o escopo e as condições com a equipe.",
        },
        {
            question: "O produto tem garantia?",
            answer: "As condições de garantia, incluindo prazo e cobertura, devem ser confirmadas no orçamento. Consulte os termos da configuração escolhida.",
        },
    ],
    applications: [
        {
            image: "/imgs/detail-application-1.jpg",
            title: "Piscinas residenciais",
            description: "Cerca em Alumínio • Integração à área da piscina",
        },
        {
            image: "/imgs/detail-application-2.jpg",
            title: "Ambientes de lazer",
            description: "Cerca em Alumínio • Delimitação do espaço",
        },
    ],
    related: [
        {
            image: "/imgs/related-aluminio-inox.jpg",
            title: "Alumínio + Inox",
            description: "Acabamento premium com alta durabilidade.",
        },
        {
            image: "/imgs/related-portao-automatico.jpg",
            title: "Portão Automático",
            description: "Acesso prático com controle e segurança.",
        },
        {
            image: "/imgs/related-cerca-vidro-inox.jpg",
            title: "Cerca de Vidro Inox",
            description: "Escolha este produto para compor o seu projeto.",
        },
    ],
};
