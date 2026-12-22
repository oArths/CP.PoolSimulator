import Link from "next/link";
import { CheckCircle2, Ruler } from "lucide-react";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import Breadcrumb from "@/app/components/breadcrumb";
import ProductsCatalog from "@/app/components/productsCatalog";

export const metadata = {
    title: "Produtos | CP Life",
};

export default function ProductsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-off-white">
            <Header />
            <main className="flex-1">
                <section className="bg-white">
                    <div className="mx-auto w-full max-w-[1440px] px-5 pb-9 pt-7 lg:px-14 lg:pb-10">
                        <Breadcrumb
                            items={[{ label: "Início", href: "/" }, { label: "Produtos" }]}
                        />
                        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                            <div className="flex max-w-[790px] flex-col gap-4">
                                <h1 className="text-800-40 leading-tight text-primary-blue lg:text-800-48">
                                    Produtos
                                </h1>
                                <p className="text-400-16 leading-relaxed text-neutral-gray lg:text-400-18">
                                    Encontre a proteção que combina com o seu espaço. Selecione
                                    os produtos para solicitar um orçamento.
                                </p>
                            </div>
                            <div className="flex flex-col gap-2.5 rounded-2xl bg-aqua-light p-5 lg:w-[318px]">
                                <p className="text-600-16 text-primary-blue">
                                    Sua escolha, seu projeto
                                </p>
                                <p className="flex items-start gap-2.5 text-400-14 leading-snug text-primary-blue">
                                    <CheckCircle2
                                        aria-hidden="true"
                                        className="mt-0.5 h-5 w-5 shrink-0"
                                    />
                                    Escolha → Selecione → Peça um orçamento
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mx-auto w-full max-w-[1440px] px-5 py-10 lg:px-14 lg:py-12">
                    <ProductsCatalog />
                </section>

                <section className="mx-auto w-full max-w-[1440px] px-5 pb-12 lg:px-14 lg:pb-16">
                    <div className="flex flex-col gap-5 rounded-2xl bg-aqua-light p-5 lg:flex-row lg:items-center lg:gap-6 lg:px-7 lg:py-6">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-primary-blue">
                            <Ruler aria-hidden="true" className="h-7 w-7" />
                        </span>
                        <div className="flex-1">
                            <h2 className="text-600-22 text-primary-blue lg:text-600-24">
                                Prefere começar pelo seu espaço?
                            </h2>
                            <p className="mt-1 text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                Simule seu projeto com formato, medidas e produto antes de pedir
                                um orçamento.
                            </p>
                        </div>
                        <Link
                            href="/simulator"
                            className="inline-flex items-center justify-center rounded-xl border border-primary-blue px-5 py-3 text-600-14 text-primary-blue transition-colors hover:bg-white"
                        >
                            Simule seu projeto →
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
