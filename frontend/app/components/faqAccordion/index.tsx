"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function FaqAccordion({
    items,
}: {
    items: { question: string; answer: string }[];
}) {
    const [open, setOpen] = useState<number[]>(items.map((_, index) => index));

    const toggle = (index: number) =>
        setOpen((prev) =>
            prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
        );

    return (
        <div className="flex flex-col divide-y divide-border-gray border-y border-border-gray">
            {items.map((item, index) => {
                const isOpen = open.includes(index);
                return (
                    <div key={item.question} className="py-5">
                        <button
                            type="button"
                            onClick={() => toggle(index)}
                            aria-expanded={isOpen}
                            className="flex w-full items-start justify-between gap-4 text-left"
                        >
                            <span className="text-600-16 text-primary-blue lg:text-600-18">
                                {item.question}
                            </span>
                            {isOpen ? (
                                <Minus
                                    aria-hidden="true"
                                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary-blue"
                                />
                            ) : (
                                <Plus
                                    aria-hidden="true"
                                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary-blue"
                                />
                            )}
                        </button>
                        {isOpen && (
                            <p className="mt-3 max-w-[890px] text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                {item.answer}
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
