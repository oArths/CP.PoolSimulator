import Image from "next/image";
import Link from "next/link";

export default function ProductCard({
    image,
    imageAlt,
    badge,
    badgeTone = "soft",
    title,
    description,
    note,
    href,
    linkLabel = "Conhecer solução →",
}: {
    image: string;
    imageAlt?: string;
    badge?: string;
    badgeTone?: "soft" | "solid";
    title: string;
    description: string;
    note?: string;
    href: string;
    linkLabel?: string;
}) {
    const badgeClass =
        badgeTone === "solid"
            ? "bg-primary-blue text-off-white"
            : "bg-aqua-light text-primary-blue";

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-gray bg-white shadow-[0px_2px_8px_0px_#0F263814]">
            <div className="relative aspect-[412/220] w-full overflow-hidden">
                <Image
                    src={image}
                    alt={imageAlt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 412px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5 lg:p-[22px]">
                {badge && (
                    <span
                        className={`w-fit rounded-md px-2.5 py-1 text-600-12 ${badgeClass}`}
                    >
                        {badge}
                    </span>
                )}
                <h3 className="text-700-22 leading-snug text-primary-blue">{title}</h3>
                <p className="text-400-14 text-neutral-gray lg:text-400-16">
                    {description}
                </p>
                {note && (
                    <p className="text-600-14 text-primary-blue">{note}</p>
                )}
                <Link
                    href={href}
                    className="mt-auto inline-flex w-fit items-center gap-1 pt-2 text-600-14 text-primary-blue hover:underline"
                >
                    {linkLabel}
                </Link>
            </div>
        </article>
    );
}
