import Image from "next/image";

export default function ProjectCard({
    image,
    title,
    material,
    location,
    index,
    active = false,
    onClick,
}: {
    image: string;
    title: string;
    material: string;
    location: string;
    index?: number;
    active?: boolean;
    onClick?: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={onClick ? active : undefined}
            className="group flex w-full cursor-pointer flex-col gap-3 text-left"
        >
            <span
                className={`relative block aspect-[282/160] w-full overflow-hidden rounded-xl ${
                    active ? "ring-2 ring-primary-blue ring-offset-2" : ""
                }`}
            >
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(min-width: 1024px) 282px, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {index !== undefined && (
                    <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-off-white/90 text-600-12 text-primary-blue">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                )}
            </span>
            <span className="flex flex-col gap-1.5">
                <span className="text-600-14 text-graphite lg:text-600-16">{title}</span>
                <span className="w-fit rounded-md bg-aqua-light px-2.5 py-1 text-600-12 text-primary-blue">
                    {material}
                </span>
                <span className="text-400-12 text-neutral-gray">{location}</span>
            </span>
        </button>
    );
}
