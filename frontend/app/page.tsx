import Link from "next/link";
import Header from "./components/header";
import Footer from "./components/footer";
import HomeHero from "./components/homeHero";
import SectionHeading from "./components/sectionHeading";
import ProductCard from "./components/productCard";
import Gallery from "./components/gallery";
import TestimonialCard from "./components/testimonialCard";
import CtaBanner from "./components/ctaBanner";
import {
    HOME_PRODUCTS,
    HOME_SOLUTIONS,
    HOME_PROJECTS,
    HOME_TESTIMONIALS,
} from "./json/homeContent";

const seeAllButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-border-gray bg-white px-5 py-3 text-600-14 text-primary-blue shadow-[0px_2px_8px_0px_#0F263814] transition-colors hover:bg-aqua-light";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col bg-off-white">
            <Header />
            <main className="flex-1">
                <HomeHero />

                <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14 px-5 py-12 lg:gap-16 lg:px-[72px] lg:py-20">
                    <section className="flex flex-col gap-7 lg:gap-8">
                        <SectionHeading
                            eyebrow="Produtos"
                            title="Soluções que acompanham o seu projeto"
                            description="Escolha pelo produto ou pela necessidade de proteção."
                            action={
                                <Link href="/products" className={seeAllButtonClass}>
                                    Ver todos os produtos →
                                </Link>
                            }
                        />
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {HOME_PRODUCTS.map((product) => (
                                <ProductCard key={product.title} {...product} />
                            ))}
                        </div>
                        <Link
                            href="/products"
                            className={`${seeAllButtonClass} w-full lg:hidden`}
                        >
                            Ver todos os produtos →
                        </Link>
                    </section>

                    <section className="flex flex-col gap-7 lg:gap-8">
                        <SectionHeading
                            eyebrow="Por necessidade"
                            title="A solução certa para sua necessidade"
                            description="Escolha pelo produto ou pela necessidade de proteção."
                        />
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {HOME_SOLUTIONS.map((solution) => (
                                <ProductCard key={solution.title} {...solution} />
                            ))}
                        </div>
                    </section>

                    <section className="flex flex-col gap-5">
                        <SectionHeading eyebrow="Portfólio" title="Galeria de Projetos" />
                        <p className="text-400-14 text-neutral-gray lg:text-400-16">
                            Confira nossas instalações de cercas de proteção para piscinas
                        </p>
                        <Gallery projects={HOME_PROJECTS} />
                    </section>

                    <section className="flex flex-col gap-7 lg:gap-8">
                        <SectionHeading eyebrow="Depoimentos" title="Quem confia na CPLife" />
                        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
                            {HOME_TESTIMONIALS.map((testimonial) => (
                                <TestimonialCard key={testimonial.name} {...testimonial} />
                            ))}
                        </div>
                    </section>

                    <CtaBanner />
                </div>
            </main>
            <Footer />
        </div>
    );
}
