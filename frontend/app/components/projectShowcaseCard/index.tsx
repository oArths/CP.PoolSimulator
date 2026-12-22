import Image from "next/image";

export default function ProjectShowcaseCard({
    title,
    location,
    tagline,
    image,
    meta,
    size,
}: {
    title: string;
    location: string;
    tagline: string;
    image: string;
    meta: string[];
    size: "large" | "small";
}) {
    return (
        <article className="flex flex-col">
            <div
                className={`relative w-full overflow-hidden rounded-2xl ${
                    size === "large"
                        ? "aspect-[350/250] lg:aspect-[768/620]"
                        : "aspect-[350/250] lg:aspect-[488/480]"
                }`}
            >
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes={
                        size === "large"
                            ? "(min-width: 1024px) 768px, 100vw"
                            : "(min-width: 1024px) 488px, 100vw"
                    }
                    className="object-cover"
                />
            </div>
            <div className="px-5 pt-4">
                <h3 className="text-700-24 text-primary-blue lg:text-700-28">{title}</h3>
                <p className="mt-2 text-400-14 text-neutral-gray lg:text-400-16">{location}</p>
                <p className="mt-1 text-400-12 text-neutral-gray lg:text-400-14">{tagline}</p>
                <div className="mt-4 flex flex-col gap-1.5 border-t border-border-gray pt-3 text-400-12 text-neutral-gray lg:text-400-14">
                    {meta.map((line) => (
                        <span key={line}>{line}</span>
                    ))}
                </div>
            </div>
        </article>
    );
}
