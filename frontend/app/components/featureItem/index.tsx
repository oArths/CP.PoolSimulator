import type { LucideIcon } from "lucide-react";

export default function FeatureItem({
    icon: Icon,
    title,
    description,
}: {
    icon: LucideIcon;
    title: string;
    description: string;
}) {
    return (
        <div className="flex flex-col gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-aqua-light text-primary-blue">
                <Icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="text-600-18 text-primary-blue lg:text-600-20">{title}</h3>
            <p className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                {description}
            </p>
        </div>
    );
}
