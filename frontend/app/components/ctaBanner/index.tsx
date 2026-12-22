import Link from "next/link";

export default function CtaBanner({
    eyebrow = "FAÇA A SIMULAÇÃO DO SEU PROJETO",
    title = "Veja o seu projeto antes de falar com um vendedor.",
    description = "Informe formato, medidas e produto. O simulador calcula o perímetro e organiza a estimativa inicial.",
    buttonLabel = "Simule seu projeto",
    href = "/simulator",
    note = "Sem compromisso • 100% gratuito",
}: {
    eyebrow?: string;
    title?: string;
    description?: string;
    buttonLabel?: string;
    href?: string;
    note?: string;
}) {
    return (
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-blue via-deep-blue to-deep-blue px-6 py-8 text-off-white lg:rounded-3xl lg:px-14 lg:py-14">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cp-life-cyan/20 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-cp-life-cyan/20 blur-3xl"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
                <div className="flex max-w-[700px] flex-col gap-4">
                    <span className="text-600-12 uppercase tracking-wider text-off-white/90">
                        {eyebrow}
                    </span>
                    <h2 className="text-700-28 leading-tight lg:text-700-40">{title}</h2>
                    <p className="text-400-14 leading-relaxed text-off-white/85 lg:text-400-18">
                        {description}
                    </p>
                </div>
                <div className="flex flex-col items-stretch gap-3 lg:ml-auto lg:items-center">
                    <Link
                        href={href}
                        className="inline-flex items-center justify-center rounded-xl bg-cp-life-cyan px-6 py-3.5 text-600-14 text-deep-blue transition-colors hover:bg-off-white"
                    >
                        {buttonLabel}
                    </Link>
                    <span className="text-center text-400-12 text-off-white/80">{note}</span>
                </div>
            </div>
        </section>
    );
}
