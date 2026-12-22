"use client";
import { useState } from "react";
import Image from "next/image";
import { Check, LayoutGrid } from "lucide-react";
import ProjectShowcaseCard from "../projectShowcaseCard";
import type { ProjectFilter, ShowcaseProject } from "@/app/json/projectsContent";

export default function ProjectsGallery({
    filters,
    projects,
}: {
    filters: ProjectFilter[];
    projects: ShowcaseProject[];
}) {
    const [active, setActive] = useState("todos");
    const visible =
        active === "todos" ? projects : projects.filter((project) => project.filter === active);

    return (
        <div className="flex flex-col gap-8 lg:gap-10">
            <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
                {filters.map((filter) => {
                    const isActive = filter.key === active;
                    return (
                        <button
                            key={filter.key}
                            type="button"
                            onClick={() => setActive(filter.key)}
                            aria-pressed={isActive}
                            className={`flex h-[112px] w-[238px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl text-left transition-colors lg:h-[124px] lg:w-auto ${
                                isActive
                                    ? "bg-deep-blue p-5 text-white"
                                    : "border border-border-gray bg-white hover:border-primary-blue"
                            }`}
                        >
                            {isActive ? (
                                <>
                                    <LayoutGrid aria-hidden="true" className="h-6 w-6" />
                                    <span className="mt-auto flex w-full items-center justify-between gap-2 text-600-14">
                                        <span>{filter.label}</span>
                                        <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
                                    </span>
                                </>
                            ) : (
                                <>
                                    <span className="relative block h-[70px] w-full overflow-hidden">
                                        {filter.image && (
                                            <Image
                                                src={filter.image}
                                                alt=""
                                                fill
                                                sizes="238px"
                                                className="object-cover"
                                            />
                                        )}
                                    </span>
                                    <span className="flex flex-1 items-center px-4 text-600-12 text-primary-blue lg:text-600-14">
                                        {filter.label}
                                    </span>
                                </>
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-12">
                {visible.map((project) => (
                    <div
                        key={project.id}
                        className={`${
                            visible.length === 1
                                ? "lg:col-span-12"
                                : project.size === "large"
                                  ? "lg:col-span-7"
                                  : "lg:col-span-5"
                        }`}
                    >
                        <ProjectShowcaseCard {...project} />
                    </div>
                ))}
            </div>
        </div>
    );
}
