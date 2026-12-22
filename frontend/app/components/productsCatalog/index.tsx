"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    Check,
    ClipboardList,
    MessageSquare,
    SlidersHorizontal,
    X,
} from "lucide-react";
import {
    CATALOG_CATEGORIES,
    CATALOG_MATERIALS,
    CATALOG_PRODUCTS,
    CATALOG_SORT_OPTIONS,
    type CatalogProduct,
} from "@/app/json/productsContent";

type Category = (typeof CATALOG_CATEGORIES)[number];
type Material = (typeof CATALOG_MATERIALS)[number];
type SortOption = (typeof CATALOG_SORT_OPTIONS)[number];

function FilterOption({
    label,
    active,
    shape = "circle",
    onClick,
}: {
    label: string;
    active: boolean;
    shape?: "circle" | "square";
    onClick: () => void;
}) {
    return (
        <button type="button" onClick={onClick} className="flex items-center gap-2.5 text-left">
            <span
                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border ${
                    shape === "circle" ? "rounded-full" : "rounded"
                } ${
                    active
                        ? "border-primary-blue bg-primary-blue text-white"
                        : "border-border-gray bg-white"
                }`}
            >
                {active && <Check aria-hidden="true" className="h-3 w-3" />}
            </span>
            <span className={`text-400-14 ${active ? "text-primary-blue" : "text-graphite"}`}>
                {label}
            </span>
        </button>
    );
}

export default function ProductsCatalog() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<Category>("Todos os produtos");
    const [material, setMaterial] = useState<Material | null>(null);
    const [sort, setSort] = useState<SortOption>("Ordem do catálogo");
    const [selected, setSelected] = useState<string[]>([CATALOG_PRODUCTS[0].slug]);

    const toggleSelected = (slug: string) =>
        setSelected((prev) =>
            prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
        );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        const list = CATALOG_PRODUCTS.filter(
            (product) =>
                (category === "Todos os produtos" || product.category === category) &&
                (!material || product.material === material) &&
                (!q ||
                    product.name.toLowerCase().includes(q) ||
                    product.description.toLowerCase().includes(q)),
        );
        return sort === "Nome (A–Z)"
            ? [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
            : list;
    }, [query, category, material, sort]);

    const selectedProducts = selected
        .map((slug) => CATALOG_PRODUCTS.find((product) => product.slug === slug))
        .filter((product): product is CatalogProduct => Boolean(product));

    const hasActiveFilters =
        category !== "Todos os produtos" || material !== null || query.trim() !== "";

    const scrollToSummary = () =>
        document
            .getElementById("resumo-selecao")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });

    return (
        <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <label className="flex w-full max-w-[568px] flex-col gap-2">
                    <span className="text-400-14 text-graphite">Buscar produto</span>
                    <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Digite o nome do produto"
                        className="w-full rounded-xl border border-border-gray bg-white px-4 py-3.5 text-400-16 text-graphite outline-none placeholder:text-neutral-gray focus:border-primary-blue"
                    />
                </label>
                <button
                    type="button"
                    onClick={scrollToSummary}
                    className="flex w-fit cursor-pointer items-center gap-2.5 rounded-xl border border-border-gray bg-white px-5 py-3.5 text-600-14 text-primary-blue shadow-[0px_2px_8px_0px_#0F263814] transition-colors hover:bg-aqua-light"
                >
                    <ClipboardList aria-hidden="true" className="h-5 w-5" />
                    Meu orçamento
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-aqua-light text-700-12">
                        {selectedProducts.length}
                    </span>
                </button>
            </div>

            <div className="grid gap-8 lg:grid-cols-[232px_1fr] lg:gap-8">
                <aside className="flex flex-col gap-7">
                    <div className="flex items-center justify-between">
                        <h2 className="text-600-20 text-primary-blue">Filtrar por</h2>
                        <SlidersHorizontal aria-hidden="true" className="h-[18px] w-[18px] text-primary-blue" />
                    </div>

                    <div className="flex flex-col gap-2.5">
                        <h3 className="text-400-14 text-graphite">Categoria</h3>
                        {CATALOG_CATEGORIES.map((option) => (
                            <FilterOption
                                key={option}
                                label={option}
                                active={category === option}
                                onClick={() => setCategory(option)}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col gap-2.5 border-t border-border-gray pt-6">
                        <h3 className="text-400-14 text-graphite">Material</h3>
                        {CATALOG_MATERIALS.map((option) => (
                            <FilterOption
                                key={option}
                                label={option}
                                shape="square"
                                active={material === option}
                                onClick={() => setMaterial(material === option ? null : option)}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col gap-2 border-t border-border-gray pt-6">
                        <h3 className="text-600-14 text-primary-blue">Por necessidade</h3>
                        <p className="text-400-14 leading-relaxed text-neutral-gray">
                            Conheça as soluções para o seu espaço.
                        </p>
                        {["Cercas para Piscinas", "Cerca para os pets", "Delimitação de espaços"].map(
                            (label) => (
                                <Link
                                    key={label}
                                    href="/products"
                                    className="flex items-center justify-between text-400-14 text-primary-blue hover:underline"
                                >
                                    {label}
                                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                </Link>
                            ),
                        )}
                    </div>

                    <div className="flex flex-col gap-2 rounded-2xl bg-aqua-light p-5">
                        <MessageSquare aria-hidden="true" className="h-6 w-6 text-primary-blue" />
                        <h3 className="mt-1 text-600-14 text-primary-blue">
                            Precisa de orientação?
                        </h3>
                        <p className="text-400-14 leading-relaxed text-graphite">
                            Converse com a CPLife sobre a escolha para o seu projeto.
                        </p>
                        <Link
                            href="/"
                            className="mt-1 w-fit text-600-14 text-primary-blue hover:underline"
                        >
                            Fale com a equipe →
                        </Link>
                    </div>
                </aside>

                <div className="flex min-w-0 flex-col gap-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-600-14 text-neutral-gray">
                            {filtered.length}{" "}
                            {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
                        </p>
                        <label className="flex items-center gap-2 text-400-14 text-neutral-gray">
                            Ordenar por:
                            <select
                                value={sort}
                                onChange={(event) => setSort(event.target.value as SortOption)}
                                className="rounded-xl border border-border-gray bg-white px-3.5 py-2.5 text-400-14 text-graphite outline-none focus:border-primary-blue"
                            >
                                {CATALOG_SORT_OPTIONS.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
                            {filtered.map((product) => {
                                const isSelected = selected.includes(product.slug);
                                return (
                                    <article
                                        key={product.slug}
                                        className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0px_2px_8px_0px_#0F263814] ${
                                            isSelected
                                                ? "border-2 border-primary-blue"
                                                : "border border-border-gray"
                                        }`}
                                    >
                                        <div className="relative aspect-[339/190] w-full overflow-hidden">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                sizes="(min-width: 1280px) 339px, (min-width: 640px) 45vw, 100vw"
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col gap-2 p-6">
                                            <h3 className="text-700-22 leading-snug text-primary-blue">
                                                {product.name}
                                            </h3>
                                            <p className="text-400-14 text-neutral-gray">
                                                {product.description}
                                            </p>
                                            <p className="text-600-14 text-primary-blue">
                                                Sob orçamento
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => toggleSelected(product.slug)}
                                                className="mt-auto flex w-fit cursor-pointer items-center gap-2 pt-2 text-600-14 text-primary-blue hover:underline"
                                            >
                                                {isSelected ? (
                                                    <>
                                                        <Check aria-hidden="true" className="h-4 w-4" />
                                                        Produto selecionado
                                                    </>
                                                ) : (
                                                    "Selecionar produto +"
                                                )}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}

                            {selectedProducts.length > 0 && (
                                <div
                                    id="resumo-selecao"
                                    className="flex scroll-mt-6 flex-col gap-4 rounded-2xl bg-gradient-to-br from-deep-blue to-primary-blue p-6 text-off-white sm:col-span-2 xl:col-span-2 xl:col-start-2 lg:p-8"
                                >
                                    <p className="text-600-12 uppercase tracking-wider text-aqua-light">
                                        Meu orçamento
                                    </p>
                                    <h3 className="text-700-24 text-white lg:text-700-28">
                                        Sua seleção para o projeto
                                    </h3>
                                    <p className="text-400-14 text-off-white/80">
                                        {selectedProducts.length}{" "}
                                        {selectedProducts.length === 1
                                            ? "produto selecionado"
                                            : "produtos selecionados"}{" "}
                                        • Você pode escolher mais de um.
                                    </p>

                                    <ul className="mt-2 flex flex-col gap-3">
                                        {selectedProducts.map((product) => (
                                            <li key={product.slug} className="flex items-center gap-3">
                                                <span className="relative h-12 w-[72px] shrink-0 overflow-hidden rounded-lg">
                                                    <Image
                                                        src={product.image}
                                                        alt=""
                                                        fill
                                                        sizes="72px"
                                                        className="object-cover"
                                                    />
                                                </span>
                                                <span className="flex min-w-0 flex-col">
                                                    <span className="truncate text-600-14 text-white">
                                                        {product.name}
                                                    </span>
                                                    <span className="text-400-12 text-off-white/75">
                                                        Sob orçamento
                                                    </span>
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleSelected(product.slug)}
                                                    aria-label={`Remover ${product.name}`}
                                                    className="ml-auto cursor-pointer rounded-full p-1.5 text-off-white/80 transition-colors hover:bg-white/10 hover:text-white"
                                                >
                                                    <X aria-hidden="true" className="h-4 w-4" />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-2 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-400-12 text-off-white/80 sm:text-400-14">
                                            O orçamento será definido conforme o seu projeto.
                                        </p>
                                        <Link
                                            href="/simulator"
                                            className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-5 py-3 text-600-14 text-deep-blue transition-colors hover:bg-off-white"
                                        >
                                            Solicitar orçamento →
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-border-gray bg-white p-8 text-center text-400-14 text-neutral-gray">
                            Nenhum produto encontrado com os filtros selecionados.
                        </div>
                    )}

                    <p className="text-400-14 text-neutral-gray">
                        {hasActiveFilters
                            ? `Mostrando ${filtered.length} de ${CATALOG_PRODUCTS.length} produtos.`
                            : `Você está vendo todos os ${filtered.length} produtos do catálogo.`}
                    </p>
                </div>
            </div>
        </div>
    );
}
