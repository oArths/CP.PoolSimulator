import type { ReactNode } from "react";

export default function SectionHeading({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    action?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-[680px] flex-col gap-2.5">
                <span className="w-fit rounded-full bg-aqua-light px-3 py-1.5 text-600-12 uppercase tracking-wider text-primary-blue">
                    {eyebrow}
                </span>
                <h2 className="text-700-28 leading-tight text-primary-blue lg:text-700-36">
                    {title}
                </h2>
                {description && (
                    <p className="text-400-16 text-neutral-gray lg:text-400-18">
                        {description}
                    </p>
                )}
            </div>
            {action && <div className="hidden shrink-0 lg:block">{action}</div>}
        </div>
    );
}
