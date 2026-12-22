"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
    mainImage,
    badge,
    images,
}: {
    mainImage: string;
    badge: string;
    images: { src: string; caption: string }[];
}) {
    const [active, setActive] = useState<number | null>(null);
    const current = active === null ? mainImage : images[active].src;

    return (
        <div className="flex flex-col gap-3">
            <div className="relative aspect-[744/480] w-full overflow-hidden rounded-2xl bg-aqua-light">
                <Image
                    key={current}
                    src={current}
                    alt=""
                    fill
                    preload
                    sizes="(min-width: 1024px) 744px, 100vw"
                    className="object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-600-12 uppercase tracking-wide text-primary-blue backdrop-blur">
                    {badge}
                </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {images.map((image, index) => (
                    <button
                        key={image.caption}
                        type="button"
                        onClick={() => setActive(index)}
                        aria-pressed={active === index}
                        className="flex cursor-pointer flex-col gap-1.5 text-left"
                    >
                        <span
                            className={`relative block aspect-[177/100] w-full overflow-hidden rounded-lg border-2 ${
                                active === index ? "border-primary-blue" : "border-transparent"
                            }`}
                        >
                            <Image
                                src={image.src}
                                alt={image.caption}
                                fill
                                sizes="(min-width: 1024px) 177px, 50vw"
                                className="object-cover"
                            />
                        </span>
                        <span
                            className={`text-400-12 ${
                                active === index ? "text-primary-blue" : "text-neutral-gray"
                            }`}
                        >
                            {image.caption}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
