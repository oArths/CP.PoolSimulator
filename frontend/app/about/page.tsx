import Image from "next/image";
import Link from "next/link";
import {
    BadgeCheck,
    Compass,
    HeartHandshake,
    Settings2,
    ShieldCheck,
    Sprout,
    Wallet,
    Wrench,
} from "lucide-react";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import Breadcrumb from "@/app/components/breadcrumb";
import FeatureItem from "@/app/components/featureItem";
import SectionHeading from "@/app/components/sectionHeading";
import InstagramLogo from "@/app/components/svg/instagramLogo";

export const metadata = {
    title: "A CP Life | CP Life",
};

const VALUES = [
    {
        icon: HeartHandshake,
        title: "Missão",
        description:
            "Proporcionar uma expressiva melhoria na qualidade de vida de nossos clientes, colaboradores, parceiros e comunidade. Transformar nossos serviços em uma experiência positiva para nossos clientes.",
    },
    {
        icon: Compass,
        title: "Visão",
        description:
            "Fornecer algo simples que esteja na vanguarda da satisfação de nossos colaboradores e clientes, dos serviços e da instalação dos produtos que vendemos.",
    },
    {
        icon: Sprout,
        title: "Valores",
        description:
            "Busca contínua pela excelência, respeito e comunicação transparente, valorizando a diversidade e o nosso meio ambiente.",
    },
];

const QUALITIES = [
    {
        image: "/imgs/about-quality-1.jpg",
        imageAlt: "Piscina com cercas de proteção em uma residência",
        title: "Qualidade",
        description:
            "Os produtos oferecidos pela CP Life são referência em qualidade e possuem selos de órgãos nacionais e internacionais.",
        linkLabel: "Produtos selecionados com cuidado",
    },
    {
        image: "/imgs/about-quality-2.jpg",
        imageAlt: "Cerca de proteção ao redor de piscina com água verde",
        title: "Cercas de qualidade",
        description:
            "Uma cerca de segurança ajuda a manter crianças longe da piscina sem supervisão e pode impedir que pets entrem na água.",
        linkLabel: "Proteção para crianças e pets",
    },
    {
        image: "/imgs/about-quality-3.jpg",
        imageAlt: "Piscina com cerca de proteção e deck de pedra",
        title: "Resistentes",
        description:
            "Os materiais que compõem nossas cercas são ultra resistentes e proporcionam durabilidade e confiança.",
        linkLabel: "Durabilidade em cada detalhe",
    },
];

const DIFFERENTIALS = [
    {
        icon: BadgeCheck,
        title: "Qualidade superior",
        description:
            "Os produtos comercializados passam por análises de nossos especialistas e contam com a experiência de mercado de nosso diretor.",
    },
    {
        icon: Wrench,
        title: "Instaladores especializados",
        description:
            "Nossa credibilidade vem de uma equipe especializada de instaladores, que trabalha de forma primorosa e detalhada.",
    },
    {
        icon: Settings2,
        title: "Equipamentos modernos",
        description:
            "Utilizamos as ferramentas mais modernas disponíveis no mercado e colocamos a tecnologia a favor de nossos clientes.",
    },
    {
        icon: Wallet,
        title: "Melhor custo-benefício",
        description:
            "Temos produtos para diferentes orçamentos. Mesmo com todas as vantagens diante dos concorrentes, oferecemos orçamentos reduzidos.",
    },
];

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-1">
                <section className="bg-deep-blue text-off-white">
                    <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-7 lg:px-[72px] lg:pb-14 lg:pt-10">
                        <Breadcrumb
                            tone="dark"
                            items={[{ label: "Início", href: "/" }, { label: "A CP Life" }]}
                        />

                        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1fr_480px] lg:gap-12 xl:grid-cols-[1fr_600px] xl:gap-16">
                            <div className="flex flex-col items-start gap-6">
                                <span className="rounded-full bg-off-white px-4 py-1.5 text-600-12 text-primary-blue">
                                    A CP Life
                                </span>
                                <h1 className="max-w-[632px] text-800-40 leading-[1.08] tracking-[-0.02em] lg:text-800-64">
                                    Protegendo aqueles que você mais ama!
                                </h1>
                                <p className="max-w-[632px] text-400-16 leading-relaxed text-off-white/90 lg:text-400-18">
                                    CP Life - Cercas para piscinas. Proteção para sua família, com
                                    qualidade em cada produto e cuidado em cada instalação.
                                </p>
                                <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                                    <Link
                                        href="/"
                                        className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-5 py-3.5 text-600-14 text-deep-blue transition-colors hover:bg-off-white"
                                    >
                                        Fale com a nossa equipe →
                                    </Link>
                                    <Link
                                        href="/products"
                                        className="inline-flex items-center justify-center rounded-xl bg-off-white px-5 py-3.5 text-600-14 text-primary-blue transition-colors hover:bg-aqua-light"
                                    >
                                        Conheça as soluções
                                    </Link>
                                </div>
                            </div>

                            <figure className="flex flex-col gap-3">
                                <div className="relative aspect-[350/280] w-full overflow-hidden rounded-2xl lg:aspect-[600/522]">
                                    <Image
                                        src="/imgs/about-hero.jpg"
                                        alt="Piscina com cerca de proteção e um cachorro branco caminhando ao lado"
                                        fill
                                        preload
                                        sizes="(min-width: 1024px) 600px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <figcaption className="flex items-center justify-between gap-4 text-400-12 text-off-white/80">
                                    <span>Proteção que valoriza o seu espaço.</span>
                                    <span>Cercas para piscinas</span>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                <section className="py-14 lg:py-20">
                    <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 lg:grid-cols-[minmax(0,1fr)_2fr] lg:gap-12 lg:px-[72px] xl:grid-cols-[500px_1fr] xl:gap-16">
                        <div className="flex flex-col items-start gap-3">
                            <span className="rounded-full bg-aqua-light px-3 py-1.5 text-600-12 uppercase tracking-wider text-primary-blue">
                                Quem somos
                            </span>
                            <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                Mais do que proteger piscinas. Cuidar de pessoas.
                            </h2>
                            <span
                                aria-hidden="true"
                                className="mt-2 block h-1.5 w-16 rounded-full bg-cp-life-cyan"
                            />
                        </div>
                        <div className="flex flex-col gap-5">
                            <p className="text-400-16 leading-relaxed text-graphite lg:text-400-18">
                                Na CP Life, temos o compromisso de garantir a máxima proteção para
                                sua família. Por isso, nos tornamos a principal referência em
                                proteção para piscinas no país.
                            </p>
                            <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                Trabalhamos com os melhores e mais seguros produtos disponíveis no
                                mercado. Nossas cercas oferecem um padrão de qualidade inigualável,
                                e nossa equipe altamente qualificada e treinada acompanha você
                                desde o atendimento inicial até a instalação.
                            </p>
                            <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                Acreditamos que nosso trabalho vai além da proteção da piscina:
                                buscamos proporcionar uma expressiva melhoria na qualidade de vida
                                de clientes, colaboradores, parceiros e comunidade, transformando
                                nossos serviços em uma experiência positiva.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="bg-off-white py-14 lg:py-16">
                    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 lg:px-[72px]">
                        <SectionHeading
                            eyebrow="Nossos valores"
                            title="O que nos move, todos os dias."
                        />
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {VALUES.map((value) => (
                                <div
                                    key={value.title}
                                    className="rounded-2xl border border-border-gray bg-white p-8"
                                >
                                    <FeatureItem
                                        icon={value.icon}
                                        title={value.title}
                                        description={value.description}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-aqua-light py-14 lg:py-16">
                    <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 lg:grid-cols-[460px_1fr] lg:gap-10 lg:px-[72px] xl:grid-cols-[560px_1fr] xl:gap-12">
                        <figure className="flex flex-col gap-3">
                            <div className="relative aspect-[560/348] w-full overflow-hidden rounded-2xl">
                                <Image
                                    src="/imgs/about-team.jpg"
                                    alt="Piscina com cerca de proteção ao entardecer"
                                    fill
                                    sizes="(min-width: 1024px) 560px, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <figcaption className="text-400-12 text-neutral-gray">
                                O cuidado da nossa equipe se reflete em cada instalação.
                            </figcaption>
                        </figure>

                        <div className="flex flex-col items-start gap-4">
                            <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                Equipe e parceiros
                            </p>
                            <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                Pessoas que fazem a proteção acontecer.
                            </h2>
                            <p className="text-400-16 leading-relaxed text-graphite lg:text-400-18">
                                A CP Life investe na valorização e no reconhecimento de sua equipe
                                e de seus parceiros, que a cada dia contribuem para os resultados e
                                a expansão da empresa.
                            </p>
                            <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                Do atendimento à instalação, uma equipe qualificada e treinada
                                trabalha para oferecer uma experiência diferenciada. Respeito e
                                comunicação transparente orientam nossas relações.
                            </p>
                            <Link
                                href="/"
                                className="mt-1 inline-flex items-center gap-2 text-600-14 text-primary-blue hover:underline"
                            >
                                <InstagramLogo aria-hidden="true" className="h-5 w-5" />
                                Conheça nosso trabalho: @cplife_cercas ↗
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="py-14 lg:py-16">
                    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 lg:px-[72px]">
                        <SectionHeading
                            eyebrow="Qualidade superior"
                            title="Confiança que começa na escolha dos materiais."
                            description="Produtos seguros, cercas de qualidade e resistência para acompanhar o seu dia a dia."
                        />

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {QUALITIES.map((quality) => (
                                <article
                                    key={quality.title}
                                    className="flex flex-col overflow-hidden rounded-2xl border border-border-gray bg-white shadow-[0px_2px_8px_0px_#0F263814]"
                                >
                                    <div className="relative aspect-[412/220] w-full overflow-hidden">
                                        <Image
                                            src={quality.image}
                                            alt={quality.imageAlt}
                                            fill
                                            sizes="(min-width: 1024px) 412px, (min-width: 768px) 50vw, 100vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col gap-2 p-6">
                                        <h3 className="text-700-22 leading-snug text-primary-blue">
                                            {quality.title}
                                        </h3>
                                        <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                            {quality.description}
                                        </p>
                                        <p className="mt-1 text-400-14 text-primary-blue">
                                            {quality.linkLabel}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <p className="flex items-start gap-3 rounded-xl bg-off-white px-5 py-3.5 text-400-14 leading-relaxed text-neutral-gray">
                            <ShieldCheck
                                aria-hidden="true"
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary-blue"
                            />
                            A cerca é uma barreira de proteção complementar. A supervisão de
                            crianças por um adulto continua indispensável.
                        </p>
                    </div>
                </section>

                <section className="bg-off-white py-14 lg:py-16">
                    <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 lg:grid-cols-[340px_1fr] lg:gap-10 lg:px-[72px] xl:grid-cols-[384px_1fr] xl:gap-16">
                        <div className="flex flex-col items-start gap-4">
                            <span className="rounded-full bg-aqua-light px-3 py-1.5 text-600-12 uppercase tracking-wider text-primary-blue">
                                Diferenciais
                            </span>
                            <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                                Por que comprar com a CP Life?
                            </h2>
                            <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                Da seleção dos produtos ao cuidado com a instalação, a excelência
                                está em cada etapa.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
                            {DIFFERENTIALS.map((item) => (
                                <FeatureItem key={item.title} {...item} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-14 lg:py-16">
                    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[72px]">
                        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-blue via-deep-blue to-deep-blue p-6 text-off-white lg:p-12">
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cp-life-cyan/20 blur-3xl"
                            />
                            <div className="relative grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-12">
                                <div className="flex flex-col items-start gap-5">
                                    <span className="rounded-full bg-off-white px-4 py-1.5 text-600-12 text-primary-blue">
                                        Contato
                                    </span>
                                    <h2 className="max-w-[716px] text-700-28 leading-tight lg:text-700-40">
                                        Vamos cuidar do que é mais importante para você?
                                    </h2>
                                    <p className="max-w-[716px] text-400-14 leading-relaxed text-off-white/85 lg:text-400-18">
                                        Converse com nossa equipe sobre a proteção da sua piscina
                                        ou comece pela simulação do seu projeto.
                                    </p>
                                    <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                                        <Link
                                            href="/"
                                            className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-5 py-3.5 text-600-14 text-deep-blue transition-colors hover:bg-off-white"
                                        >
                                            Fale com a equipe →
                                        </Link>
                                        <Link
                                            href="/simulator"
                                            className="inline-flex items-center justify-center rounded-xl bg-off-white px-5 py-3.5 text-600-14 text-primary-blue transition-colors hover:bg-aqua-light"
                                        >
                                            Simule seu projeto
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2 text-400-14">
                                    <p className="text-600-12 uppercase tracking-wider text-off-white/80">
                                        Fale com a CP Life
                                    </p>
                                    <p className="text-700-22 text-off-white lg:text-700-24">
                                        11 5510-1952 • 11 99494-3003
                                    </p>
                                    <p className="text-off-white/90">contato@cplife.com.br</p>
                                    <span
                                        aria-hidden="true"
                                        className="my-3 block h-px w-full bg-off-white/30"
                                    />
                                    <p className="leading-relaxed text-off-white/90">
                                        R. Arquiteto Olavo Redig de Campos, 105
                                        <br />
                                        Chácara Santo Antônio - SP, 04711-904
                                    </p>
                                    <p className="mt-2 leading-relaxed text-off-white/90">
                                        Seg - Sex: 08h00 - 20h00
                                        <br />
                                        Sáb: 08h00 - 14h00
                                    </p>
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
