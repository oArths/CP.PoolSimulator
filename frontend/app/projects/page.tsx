import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ruler, ShieldCheck } from "lucide-react";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import Breadcrumb from "@/app/components/breadcrumb";
import ProjectsGallery from "@/app/components/projectsGallery";
import { PROJECT_FILTERS, SHOWCASE_PROJECTS } from "@/app/json/projectsContent";

export const metadata = {
    title: "Projetos | CP Life",
};

const SOLUTIONS = [
    {
        title: "Cercas para Piscinas",
        description: "Pense no perímetro da água e nos acessos à área de lazer.",
    },
    {
        title: "Cerca para os pets",
        description: "Considere os limites do quintal e os espaços de circulação do seu pet.",
    },
    {
        title: "Delimitação de espaços",
        description: "Observe os caminhos, o jardim e as áreas que você deseja separar.",
    },
];

export default function ProjectsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-1">
                <section>
                    <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-7 lg:px-[72px]">
                        <Breadcrumb
                            items={[{ label: "Início", href: "/" }, { label: "Projetos" }]}
                        />

                        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10 xl:grid-cols-[842px_1fr] xl:gap-14">
                            <div className="flex flex-col gap-2">
                                <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                    Showroom CPLIFE
                                </p>
                                <h1 className="text-800-40 leading-none tracking-[-0.02em] text-primary-blue lg:text-800-64">
                                    Projetos
                                </h1>
                                <p className="mt-2 text-700-22 leading-tight text-primary-blue lg:text-700-32">
                                    A proteção faz parte da paisagem.
                                </p>
                            </div>
                            <div className="flex flex-col items-start gap-4 lg:pt-3">
                                <p className="max-w-[390px] text-400-16 leading-relaxed text-neutral-gray lg:text-400-18">
                                    Explore nossas instalações e descubra como diferentes soluções
                                    se integram a cada espaço.
                                </p>
                                <Link
                                    href="/projects"
                                    className="text-600-14 text-primary-blue hover:underline"
                                >
                                    Explore a galeria ↓
                                </Link>
                            </div>
                        </div>

                        <div className="mt-8">
                            <div className="relative aspect-[350/240] w-full overflow-hidden rounded-2xl lg:aspect-[1296/600]">
                                <Image
                                    src="/imgs/projects-featured.jpg"
                                    alt="Piscina com cerca de proteção branca e área de lazer ao redor"
                                    fill
                                    preload
                                    sizes="(min-width: 1024px) 1296px, 100vw"
                                    className="object-cover"
                                />
                                <span className="absolute left-4 top-4 rounded-full bg-primary-blue px-4 py-2 text-600-12 uppercase tracking-wide text-off-white lg:left-7 lg:top-7">
                                    Projeto em destaque
                                </span>
                            </div>

                            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                <div className="flex flex-col gap-1.5">
                                    <h2 className="text-700-22 text-primary-blue lg:text-700-24">
                                        Proteção que valoriza o seu espaço.
                                    </h2>
                                    <p className="text-400-14 text-neutral-gray lg:text-400-16">
                                        Cercas para piscinas • Integração entre a água, o jardim e a
                                        área de lazer.
                                    </p>
                                    <p className="mt-2 text-400-12 text-neutral-gray">
                                        Vidro · Tela, instalação e cidade a confirmar
                                    </p>
                                </div>
                                <Link
                                    href="/projects"
                                    className="shrink-0 text-600-14 text-primary-blue hover:underline"
                                >
                                    Veja as soluções em cada ambiente ↓
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-12 lg:py-16">
                    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 lg:px-[72px]">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                            <div className="flex flex-col gap-2">
                                <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                    Galeria de projetos
                                </p>
                                <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                    Diferentes espaços. Novas perspectivas.
                                </h2>
                            </div>
                            <p className="max-w-[300px] text-400-14 leading-relaxed text-neutral-gray lg:text-right lg:text-400-16">
                                Confira nossas instalações de cercas de proteção para piscinas
                            </p>
                        </div>

                        <ProjectsGallery
                            filters={PROJECT_FILTERS}
                            projects={SHOWCASE_PROJECTS}
                        />
                    </div>
                </section>

                <section className="bg-deep-blue py-14 text-off-white lg:py-16">
                    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[72px]">
                        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-16">
                            <div className="flex flex-col gap-2">
                                <p className="text-600-12 uppercase tracking-wider text-cp-life-cyan">
                                    Um olhar mais próximo
                                </p>
                                <h2 className="text-700-28 leading-tight text-off-white lg:text-700-36">
                                    Os detalhes também desenham o espaço.
                                </h2>
                            </div>
                            <p className="text-400-14 leading-relaxed text-off-white/85 lg:text-400-16">
                                Observe os encontros com o piso, os materiais e o desenho do
                                perímetro nas instalações da galeria.
                            </p>
                        </div>

                        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-10 xl:grid-cols-[768px_1fr]">
                            <div className="flex flex-col gap-4">
                                <div className="relative aspect-[350/240] w-full overflow-hidden rounded-2xl lg:aspect-[768/370]">
                                    <Image
                                        src="/imgs/projects-vidro.jpg"
                                        alt="Detalhe dos pontos de apoio de vidro em uma cerca"
                                        fill
                                        sizes="(min-width: 1024px) 768px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <h3 className="text-600-20 text-off-white lg:text-600-22">
                                        Transparência e pontos de apoio
                                    </h3>
                                    <p className="text-400-14 text-off-white/80">
                                        O vidro e os elementos de fixação em destaque na Cerca de
                                        Vidro Inox.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 lg:mt-12">
                                <div className="relative aspect-[350/240] w-full overflow-hidden rounded-2xl lg:aspect-[488/300]">
                                    <Image
                                        src="/imgs/projects-inox.jpg"
                                        alt="Cerca de aço inox delimitando a área da piscina"
                                        fill
                                        sizes="(min-width: 1024px) 488px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <h3 className="text-600-20 text-off-white lg:text-600-22">
                                        Linhas que delimitam
                                    </h3>
                                    <p className="text-400-14 text-off-white/80">
                                        O encontro entre a cerca, a circulação e o jardim na Cerca
                                        de Aço Inox.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-14 lg:py-16">
                    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[72px]">
                        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-12 xl:grid-cols-[440px_1fr] xl:gap-20">
                            <div className="flex flex-col items-start gap-4">
                                <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                    Para o seu espaço
                                </p>
                                <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                    Qual solução combina com o seu projeto?
                                </h2>
                                <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                    Comece pela necessidade de proteção. Depois, compare materiais,
                                    transparência e acessos com a nossa equipe.
                                </p>
                                <Link
                                    href="/products"
                                    className="mt-2 inline-flex items-center justify-center rounded-xl border border-primary-blue px-5 py-3 text-600-14 text-primary-blue transition-colors hover:bg-aqua-light"
                                >
                                    Conheça as soluções →
                                </Link>
                            </div>

                            <div className="flex flex-col divide-y divide-border-gray border-y border-border-gray">
                                {SOLUTIONS.map((solution) => (
                                    <Link
                                        key={solution.title}
                                        href="/products"
                                        className="group flex items-start justify-between gap-6 py-6"
                                    >
                                        <span className="flex flex-col gap-1.5">
                                            <span className="text-600-20 text-primary-blue lg:text-600-22">
                                                {solution.title}
                                            </span>
                                            <span className="text-400-14 text-neutral-gray lg:text-400-16">
                                                {solution.description}
                                            </span>
                                        </span>
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="mt-1 h-6 w-6 shrink-0 text-primary-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <p className="mt-10 flex items-start gap-3 rounded-xl bg-off-white px-5 py-3.5 text-400-14 leading-relaxed text-neutral-gray">
                            <ShieldCheck
                                aria-hidden="true"
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary-blue"
                            />
                            A cerca é uma barreira de proteção complementar. A supervisão de
                            crianças por um adulto continua indispensável.
                        </p>

                        <div className="mt-8 rounded-2xl border-t-4 border-cp-life-cyan bg-aqua-light p-6 lg:p-12">
                            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                                <div className="flex max-w-[826px] flex-col items-start gap-4">
                                    <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                        Seu projeto começa aqui
                                    </p>
                                    <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                        Leve a inspiração para o seu espaço.
                                    </h2>
                                    <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                        Informe formato, medidas e produto. Visualize o perímetro
                                        e organize uma estimativa inicial antes de solicitar um
                                        orçamento.
                                    </p>
                                    <div className="mt-2 flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                                        <Link
                                            href="/simulator"
                                            className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-5 py-3.5 text-600-14 text-deep-blue transition-colors hover:bg-white"
                                        >
                                            Simule seu projeto →
                                        </Link>
                                        <Link
                                            href="/simulator"
                                            className="inline-flex items-center justify-center rounded-xl border border-primary-blue px-5 py-3.5 text-600-14 text-primary-blue transition-colors hover:bg-white"
                                        >
                                            Solicitar orçamento
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex w-full flex-col gap-3 rounded-2xl bg-white p-6 lg:w-[310px] lg:shrink-0">
                                    <Ruler aria-hidden="true" className="h-7 w-7 text-primary-blue" />
                                    <h3 className="text-600-16 text-primary-blue">
                                        Tenha em mãos
                                    </h3>
                                    <p className="text-400-14 leading-relaxed text-neutral-gray">
                                        O formato do espaço
                                        <br />
                                        As medidas do perímetro
                                        <br />
                                        A solução que você procura
                                    </p>
                                    <Link
                                        href="/"
                                        className="mt-1 text-400-14 leading-relaxed text-primary-blue hover:underline"
                                    >
                                        Ainda tem dúvidas? Fale com a equipe →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
