export interface ProjectFilter {
    key: string;
    label: string;
    image?: string;
}

export interface ShowcaseProject {
    id: string;
    filter: string;
    title: string;
    location: string;
    tagline: string;
    image: string;
    meta: string[];
    size: "large" | "small";
}

export const PROJECT_FILTERS: ProjectFilter[] = [
    { key: "todos", label: "Todos os projetos" },
    { key: "vidro", label: "Cerca de Vidro Inox", image: "/imgs/projects-vidro.jpg" },
    { key: "aco", label: "Cerca de Aço Inox", image: "/imgs/projects-inox.jpg" },
    { key: "automatico", label: "Portão automático", image: "/imgs/projects-automatico.jpg" },
    { key: "manual", label: "Portão manual", image: "/imgs/projects-manual.jpg" },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
    {
        id: "cerca-32mm",
        filter: "vidro",
        title: "Cerca 32 mm",
        location: "Residência em São Paulo",
        tagline: "Transparência junto à água",
        image: "/imgs/projects-32mm.jpg",
        meta: ["Vidro e inox · Residencial · São Paulo", "Tela a confirmar"],
        size: "large",
    },
    {
        id: "cerca-aco-inox",
        filter: "aco",
        title: "Cerca de Aço Inox",
        location: "Condomínio em Curitiba",
        tagline: "O contorno da área de lazer",
        image: "/imgs/projects-inox.jpg",
        meta: ["Aço inox · Condomínio · Curitiba", "Tela a confirmar"],
        size: "small",
    },
    {
        id: "cerca-madeira",
        filter: "manual",
        title: "Cerca de Madeira",
        location: "Casa de Praia em Búzios",
        tagline: "Entre o jardim e a piscina",
        image: "/imgs/projects-automatico.jpg",
        meta: ["Madeira · Casa de praia · Búzios", "Tela a confirmar"],
        size: "small",
    },
    {
        id: "tampa-automatica",
        filter: "automatico",
        title: "Tampa Automática",
        location: "Clube de Campo em Brasília",
        tagline: "A piscina sob outro olhar",
        image: "/imgs/projects-manual.jpg",
        meta: ["Clube de campo · Brasília", "Material e tela a confirmar"],
        size: "large",
    },
];
