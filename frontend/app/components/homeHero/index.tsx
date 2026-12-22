import Image from "next/image";
import Link from "next/link";

const METRICS = [
    { value: "+3.000", label: "projetos entregues" },
    { value: "6 anos", label: "de experiência" },
    { value: "100%", label: "garantia de qualidade" },
];

export default function HomeHero() {
    return (
        <section className="relative isolate overflow-hidden bg-deep-blue text-off-white">
            <Image
                src="/imgs/home-hero-bg.jpg"
                alt=""
                fill
                preload
                fetchPriority="high"
                sizes="100vw"
                className="-z-20 object-cover object-center"
            />
            <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-r from-deep-blue/95 via-primary-blue/85 to-primary-blue/70"
            />
            <span
                aria-hidden="true"
                className="absolute -right-24 -top-24 -z-10 h-[360px] w-[360px] rounded-full bg-cp-life-cyan lg:h-[520px] lg:w-[520px]"
            />

            <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-10 lg:flex-row lg:items-center lg:gap-16 lg:px-[72px] lg:py-14">
                <div className="flex flex-1 flex-col items-start gap-5 lg:gap-6">
                    <span className="rounded-full bg-aqua-light px-4 py-1.5 text-600-12 text-primary-blue lg:text-600-14">
                        Proteção para piscinas • desde 2007
                    </span>
                    <h1 className="max-w-[600px] text-800-40 leading-[1.08] tracking-[-0.02em] lg:text-800-64">
                        Segurança que protege sem esconder o seu espaço.
                    </h1>
                    <p className="max-w-[540px] text-400-16 leading-relaxed text-off-white/90 lg:text-400-18">
                        Configure sua cerca, visualize o perímetro e receba uma estimativa
                        inicial de produtos, frete e instalação.
                    </p>

                    <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                        <Link
                            href="/simulator"
                            className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-5 py-3.5 text-600-14 text-deep-blue transition-colors hover:bg-off-white"
                        >
                            Simule sua cerca
                        </Link>
                        <Link
                            href="/products"
                            className="inline-flex items-center justify-center rounded-xl border border-off-white/70 px-5 py-3.5 text-600-14 text-off-white transition-colors hover:bg-off-white/10"
                        >
                            Conheça as soluções
                        </Link>
                    </div>

                    <dl className="flex w-full items-start pt-2 lg:gap-6">
                        {METRICS.map((metric, index) => (
                            <div
                                key={metric.label}
                                className={`flex flex-1 flex-col gap-1 ${
                                    index > 0 ? "border-l border-off-white/25 pl-4 lg:pl-6" : ""
                                }`}
                            >
                                <dt className="sr-only">{metric.label}</dt>
                                <dd className="text-700-24 text-off-white lg:text-700-28">
                                    {metric.value}
                                </dd>
                                <dd className="text-400-12 text-off-white/80 lg:text-400-14">
                                    {metric.label}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="relative aspect-[350/240] w-full shrink-0 overflow-hidden rounded-2xl lg:h-[476px] lg:w-[576px] lg:aspect-auto lg:rounded-3xl">
                    <Image
                        src="/imgs/home-hero.jpg"
                        alt="Piscina protegida por cerca de vidro ao lado de uma casa moderna"
                        fill
                        preload
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 576px, 100vw"
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
