export interface HomeProduct {
    image: string;
    imageAlt: string;
    badge?: string;
    badgeTone?: "soft" | "solid";
    title: string;
    description: string;
    href: string;
}

export interface HomeProject {
    image: string;
    title: string;
    material: string;
    location: string;
}

export interface HomeTestimonial {
    name: string;
    role: string;
    source: string;
    quote: string;
    disclaimer: string;
}

export const HOME_PRODUCTS: HomeProduct[] = [
    {
        image: "/imgs/home-product-1.jpg",
        imageAlt: "Cerca de proteção instalada ao redor de uma piscina com vista para o vale",
        badge: "Mais vendido",
        badgeTone: "soft",
        title: "Cerca Premium 16mm",
        description: "Leve, removível e integrada ao ambiente.",
        href: "/products",
    },
    {
        image: "/imgs/home-product-2.jpg",
        imageAlt: "Criança ao lado de piscina protegida por cerca",
        badge: "Premium",
        badgeTone: "soft",
        title: "Poste Sólido 28,5mm",
        description: "Acabamento premium com alta durabilidade.",
        href: "/products",
    },
    {
        image: "/imgs/home-product-3.jpg",
        imageAlt: "Piscina com cerca de proteção em frente a um pavilhão de telhas",
        badge: "Automação",
        badgeTone: "solid",
        title: "Portão Automático",
        description: "Acesso prático com controle e segurança.",
        href: "/products",
    },
];

export const HOME_SOLUTIONS: HomeProduct[] = [
    {
        image: "/imgs/home-solution-1.jpg",
        imageAlt: "Piscina com cerca de proteção e deck de madeira",
        title: "Cercas para Piscinas",
        description:
            "Proteja sua família e convidados com uma barreira segura e removível. Ideal para áreas de lazer com crianças.",
        href: "/products",
    },
    {
        image: "/imgs/home-solution-2.jpg",
        imageAlt: "Cachorro sentado ao lado de piscina cercada",
        title: "Cerca para os pets",
        description:
            "Mantenha seu pet em segurança dentro do quintal. Solução leve e resistente para áreas externas.",
        href: "/products",
    },
    {
        image: "/imgs/home-solution-3.jpg",
        imageAlt: "Cerca de vidro delimitando uma área de deck",
        title: "Delimitação de espaços",
        description:
            "Organize seu ambiente com facilidade. Ideal para eventos, jardins e áreas de lazer com design moderno.",
        href: "/products",
    },
];

export const HOME_PROJECTS: HomeProject[] = [
    {
        image: "/imgs/home-project-1.jpg",
        title: "Cerca 16mm",
        material: "Vidro + inox",
        location: "Alphaville, São Paulo",
    },
    {
        image: "/imgs/home-project-2.jpg",
        title: "Cerca 32 mm",
        material: "Aço inox",
        location: "Bertioga, Litoral Paulista",
    },
    {
        image: "/imgs/home-hero.jpg",
        title: "Poste Sólido 28,5 mm",
        material: "Automática",
        location: "Riviera de São Lourenço",
    },
    {
        image: "/imgs/home-product-3.jpg",
        title: "Pet Mini & Toy",
        material: "Madeira",
        location: "Para Pets de pequeno porte",
    },
];

const EXAMPLE_DISCLAIMER = "Exemplo de depoimento. Não representa opinião real.";

export const HOME_TESTIMONIALS: HomeTestimonial[] = [
    {
        name: "Maria Silva",
        role: "Cliente Satisfeito",
        source: "Google",
        quote:
            "A experiência foi incrível! O atendimento foi rápido e a equipe foi muito atenciosa. Recomendo com certeza!",
        disclaimer: EXAMPLE_DISCLAIMER,
    },
    {
        name: "João Almeida",
        role: "Cliente Satisfeito",
        source: "Google",
        quote:
            "O produto atendeu às minhas necessidades perfeitamente. A entrega foi rápida e a comunicação foi clara em todos os momentos.",
        disclaimer: EXAMPLE_DISCLAIMER,
    },
    {
        name: "Ana Costa",
        role: "Cliente Satisfeito",
        source: "Google",
        quote:
            "O produto atendeu às minhas necessidades perfeitamente. A entrega foi rápida e a comunicação foi clara em todos os momentos.",
        disclaimer: EXAMPLE_DISCLAIMER,
    },
];
