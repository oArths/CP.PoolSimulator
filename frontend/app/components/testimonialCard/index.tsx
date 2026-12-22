import { Info, Star } from "lucide-react";
import type { HomeTestimonial } from "@/app/json/homeContent";

export default function TestimonialCard({
    name,
    role,
    source,
    quote,
    disclaimer,
}: HomeTestimonial) {
    return (
        <article className="flex h-full min-w-[310px] snap-start flex-col overflow-hidden rounded-2xl border border-border-gray bg-white shadow-[0px_2px_8px_0px_#0F263814] lg:min-w-0">
            <div className="flex items-center gap-4 bg-gradient-to-r from-aqua-light/80 to-white px-6 py-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-aqua-light text-700-20 text-primary-blue">
                    {name.charAt(0)}
                </span>
                <span className="flex flex-col">
                    <span className="text-600-16 text-graphite">{name}</span>
                    <span className="text-400-12 text-neutral-gray">{role}</span>
                </span>
                <span className="ml-auto text-600-12 text-neutral-gray">{source}</span>
            </div>
            <div className="flex flex-1 flex-col gap-3.5 px-6 py-6">
                <span className="flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }, (_, i) => (
                        <Star
                            key={i}
                            aria-hidden="true"
                            className="h-4 w-4 fill-[#8f5700] text-[#8f5700]"
                        />
                    ))}
                </span>
                <p className="text-400-14 leading-relaxed text-graphite">&ldquo;{quote}&rdquo;</p>
                <span className="mt-auto flex items-center gap-1.5 text-400-12 text-neutral-gray">
                    <Info aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    {disclaimer}
                </span>
            </div>
        </article>
    );
}
