import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({
    items,
    tone = "light",
}: {
    items: { label: string; href?: string }[];
    tone?: "light" | "dark";
}) {
    return (
        <nav
            aria-label="Caminho da página"
            className={`flex flex-wrap items-center gap-2 text-400-14 ${
                tone === "dark" ? "text-off-white/85" : "text-neutral-gray"
            }`}
        >
            {items.map((item, index) => (
                <span key={item.label} className="flex items-center gap-2">
                    {index > 0 && (
                        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    )}
                    {item.href ? (
                        <Link href={item.href} className="hover:underline">
                            {item.label}
                        </Link>
                    ) : (
                        <span
                            aria-current="page"
                            className={tone === "dark" ? "text-off-white" : "text-primary-blue"}
                        >
                            {item.label}
                        </span>
                    )}
                </span>
            ))}
        </nav>
    );
}
