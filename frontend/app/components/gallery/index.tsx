"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "../projectCard";
import type { HomeProject } from "@/app/json/homeContent";

export default function Gallery({ projects }: { projects: HomeProject[] }) {
    const [active, setActive] = useState(0);
    const current = projects[active];

    const go = (delta: number) =>
        setActive((index) => (index + delta + projects.length) % projects.length);

    return (
        <div className="flex flex-col gap-6 lg:gap-5">
            <div className="relative">
                <div className="relative mx-auto aspect-[350/240] w-full overflow-hidden rounded-2xl lg:aspect-[1152/440] lg:w-[calc(100%-144px)]">
                    <Image
                        key={current.image}
                        src={current.image}
                        alt={current.title}
                        fill
                        sizes="(min-width: 1024px) 1152px, 100vw"
                        className="object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-primary-blue px-3.5 py-2 text-600-12 uppercase tracking-wide text-off-white">
                        Projeto em destaque
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Projeto anterior"
                    className="absolute left-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary-blue shadow-[0px_2px_8px_0px_#0F263814] transition-colors hover:bg-aqua-light lg:flex"
                >
                    <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Próximo projeto"
                    className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary-blue shadow-[0px_2px_8px_0px_#0F263814] transition-colors hover:bg-aqua-light lg:flex"
                >
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>

                <div className="mt-4 flex items-center justify-between lg:hidden">
                    <button
                        type="button"
                        onClick={() => go(-1)}
                        aria-label="Projeto anterior"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border-gray bg-white text-primary-blue transition-colors hover:bg-aqua-light"
                    >
                        <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label="Próximo projeto"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border-gray bg-white text-primary-blue transition-colors hover:bg-aqua-light"
                    >
                        <ChevronRight aria-hidden="true" className="h-5 w-5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-4">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.title}
                        {...project}
                        index={index}
                        active={index === active}
                        onClick={() => setActive(index)}
                    />
                ))}
            </div>
        </div>
    );
}
