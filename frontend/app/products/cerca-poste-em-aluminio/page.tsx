import Link from "next/link";
import Image from "next/image";
import { Check, Feather, Info, Move, Scan, ShieldCheck, Waves } from "lucide-react";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import Breadcrumb from "@/app/components/breadcrumb";
import ProductGallery from "@/app/components/productGallery";
import FaqAccordion from "@/app/components/faqAccordion";
import FeatureItem from "@/app/components/featureItem";
import ProductCard from "@/app/components/productCard";
import SectionHeading from "@/app/components/sectionHeading";
import { PRODUCT_DETAIL } from "@/app/json/productsContent";

export const metadata = {
    title: `${PRODUCT_DETAIL.name} | CP Life`,
};

const BENEFITS = [
    {
        icon: Feather,
        title: "Leve no dia a dia",
        description:
            "A leveza do alumínio em uma solução que acompanha a rotina do seu espaço.",
    },
    {
        icon: Move,
        title: "Sistema removível",
        description:
            "Possibilidade de remoção. Confirme com a equipe as orientações de uso e instalação.",
    },
    {
        icon: Waves,
        title: "Integração ao ambiente",
        description:
            "Uma cerca que delimita a área da piscina e conversa com o seu projeto.",
    },
    {
        icon: Scan,
        title: "Diferentes aplicações",
        description:
            "Piscinas e áreas de lazer. A adequação ao local é avaliada no orçamento.",
    },
];

export default function ProductDetailPage() {
    const detail = PRODUCT_DETAIL;

    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-1">
                <section>
                    <div className="mx-auto w-full max-w-[1440px] px-5 pb-14 pt-7 lg:px-14 lg:pb-16">
                        <Breadcrumb
                            items={[
                                { label: "Início", href: "/" },
                                { label: "Produtos", href: "/products" },
                                { label: detail.name },
                            ]}
                        />

                        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-10 xl:grid-cols-[744px_1fr] xl:gap-16">
                            <ProductGallery
                                mainImage={detail.mainImage}
                                badge={detail.badge}
                                images={detail.images}
                            />

                            <div className="flex flex-col items-start">
                                <p className="text-600-14 text-primary-blue">{detail.eyebrow}</p>
                                <h1 className="mt-3 text-800-36 leading-[1.08] tracking-[-0.02em] text-primary-blue lg:text-800-56">
                                    {detail.name}
                                </h1>
                                <p className="mt-5 max-w-[544px] text-400-16 leading-relaxed text-neutral-gray lg:text-400-18">
                                    {detail.description}
                                </p>

                                <ul className="mt-6 flex flex-col gap-2.5">
                                    {detail.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="flex w-fit items-center gap-2 rounded-lg bg-aqua-light px-3 py-2 text-600-14 text-primary-blue"
                                        >
                                            <Check aria-hidden="true" className="h-4 w-4" />
                                            {highlight}
                                        </li>
                                    ))}
                                    <li className="flex w-fit items-center gap-2 rounded-lg bg-aqua-light px-3 py-2 text-600-14 text-primary-blue">
                                        <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                                        {detail.warranty}
                                    </li>
                                </ul>

                                <h2 className="mt-7 text-700-24 text-primary-blue lg:text-700-30">
                                    {detail.price}
                                </h2>
                                <p className="mt-1 text-400-14 text-neutral-gray">
                                    {detail.priceNote}
                                </p>

                                <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
                                    <Link
                                        href="/simulator"
                                        className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-5 py-3.5 text-600-14 text-deep-blue transition-colors hover:bg-off-white"
                                    >
                                        Simular este produto
                                    </Link>
                                    <Link
                                        href="/simulator"
                                        className="inline-flex items-center justify-center rounded-xl border border-primary-blue px-5 py-3.5 text-600-14 text-primary-blue transition-colors hover:bg-aqua-light"
                                    >
                                        Solicitar orçamento
                                    </Link>
                                </div>

                                <Link
                                    href="/"
                                    className="mt-5 text-600-14 text-primary-blue hover:underline"
                                >
                                    Falar pelo WhatsApp →
                                </Link>

                                <p className="mt-6 max-w-[544px] text-400-12 leading-relaxed text-neutral-gray lg:mt-10">
                                    {detail.note}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-off-white py-14 lg:py-16">
                    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-14">
                        <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                            Benefícios / aplicações
                        </p>
                        <h2 className="mt-2 text-700-28 leading-tight text-primary-blue lg:text-700-36">
                            Proteção que faz parte do ambiente
                        </h2>
                        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {BENEFITS.map((benefit) => (
                                <FeatureItem key={benefit.title} {...benefit} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-14 lg:py-16">
                    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-14">
                        <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                            Especificações técnicas
                        </p>
                        <h2 className="mt-2 text-700-28 leading-tight text-primary-blue lg:text-700-36">
                            Os detalhes do seu projeto
                        </h2>
                        <p className="mt-3 text-400-14 text-neutral-gray lg:text-400-16">
                            Cada espaço pede uma configuração. Confira o que será definido com a
                            equipe CPLife.
                        </p>

                        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr] xl:grid-cols-[824px_1fr]">
                            <dl className="flex flex-col divide-y divide-border-gray overflow-hidden rounded-2xl border border-border-gray">
                                {detail.specs.map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-[184px_1fr] sm:gap-4"
                                    >
                                        <dt className="text-400-14 text-primary-blue">{label}</dt>
                                        <dd className="text-400-14 text-neutral-gray">{value}</dd>
                                    </div>
                                ))}
                            </dl>

                            <figure className="flex flex-col gap-2">
                                <div className="relative aspect-[480/336] w-full overflow-hidden rounded-2xl bg-aqua-light">
                                    <Image
                                        src={detail.specImage}
                                        alt={detail.specCaption}
                                        fill
                                        sizes="(min-width: 1024px) 480px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <figcaption className="text-400-12 leading-relaxed text-neutral-gray">
                                    {detail.specCaption}
                                </figcaption>
                            </figure>
                        </div>

                        <p className="mt-8 flex items-start gap-3 rounded-xl bg-aqua-light px-4 py-3.5 text-400-14 leading-relaxed text-graphite">
                            <Info
                                aria-hidden="true"
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary-blue"
                            />
                            {detail.specNote}
                        </p>
                    </div>
                </section>

                <section className="bg-off-white py-14 lg:py-16">
                    <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 lg:grid-cols-[1fr_2fr] lg:gap-10 lg:px-14 xl:grid-cols-[390px_1fr] xl:gap-14">
                        <div className="flex flex-col items-start gap-4">
                            <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                FAQ
                            </p>
                            <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                Antes de escolher, tire suas dúvidas
                            </h2>
                            <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                Informações para planejar a proteção do seu espaço com clareza.
                            </p>
                            <Link
                                href="/"
                                className="mt-1 text-600-14 text-primary-blue hover:underline"
                            >
                                Falar pelo WhatsApp →
                            </Link>
                        </div>
                        <FaqAccordion items={detail.faq} />
                    </div>
                </section>

                <section className="py-14 lg:py-16">
                    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-14">
                        <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                            Projetos
                        </p>
                        <h2 className="mt-2 text-700-28 leading-tight text-primary-blue lg:text-700-36">
                            Inspiração para o seu espaço
                        </h2>
                        <p className="mt-3 max-w-[900px] text-400-14 text-neutral-gray lg:text-400-16">
                            Veja aplicações visuais da cerca em alumínio. A solução para o seu local
                            será avaliada no orçamento.
                        </p>

                        <div className="mt-8 grid gap-6 md:grid-cols-2">
                            {detail.applications.map((application) => (
                                <article key={application.title} className="flex flex-col">
                                    <div className="relative aspect-[652/340] w-full overflow-hidden rounded-2xl bg-aqua-light">
                                        <Image
                                            src={application.image}
                                            alt={application.title}
                                            fill
                                            sizes="(min-width: 768px) 652px, 100vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <h3 className="mt-4 text-700-22 text-primary-blue">
                                        {application.title}
                                    </h3>
                                    <p className="mt-1 text-400-14 text-neutral-gray">
                                        {application.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-off-white py-14 lg:py-16">
                    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-7 px-5 lg:px-14">
                        <SectionHeading
                            eyebrow="Produtos relacionados"
                            title="Outras soluções para o seu projeto"
                            action={
                                <Link
                                    href="/products"
                                    className="inline-flex items-center rounded-xl border border-border-gray bg-white px-5 py-3 text-600-14 text-primary-blue shadow-[0px_2px_8px_0px_#0F263814] transition-colors hover:bg-aqua-light"
                                >
                                    Ver todos os produtos →
                                </Link>
                            }
                        />
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {detail.related.map((product) => (
                                <ProductCard
                                    key={product.title}
                                    image={product.image}
                                    title={product.title}
                                    description={product.description}
                                    note="Sob orçamento"
                                    href="/products"
                                    linkLabel="Conhecer produto →"
                                />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
