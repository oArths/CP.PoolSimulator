"use client";
import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/app/json/productsContent";

const INPUT_CLASS =
    "w-full rounded-xl border border-border-gray bg-white px-4 py-3.5 text-400-14 text-graphite outline-none placeholder:text-neutral-gray focus:border-primary-blue";

const STATES = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS",
    "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC",
    "SP", "SE", "TO",
];

interface FormState {
    name: string;
    phone: string;
    city: string;
    state: string;
    product: string;
    message: string;
}

const EMPTY_FORM: FormState = {
    name: "",
    phone: "",
    city: "",
    state: "",
    product: "",
    message: "",
};

export default function ContactForm() {
    const [form, setForm] = useState<FormState>(EMPTY_FORM);
    const [consent, setConsent] = useState(false);
    const [attachments, setAttachments] = useState<File[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<{ error: boolean; text: string } | null>(null);

    const setField = (field: keyof FormState, value: string) =>
        setForm((prev) => ({ ...prev, [field]: value }));

    const addFiles = (files: FileList | null) => {
        if (!files) return;
        const next = [...attachments, ...Array.from(files)];
        if (next.length > 3) {
            setStatus({ error: true, text: "Anexe no máximo 3 arquivos." });
        }
        setAttachments(next.slice(0, 3));
    };

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const nextErrors: Record<string, string> = {};
        if (!form.name.trim()) nextErrors.name = "Informe seu nome.";
        if (form.phone.replace(/\D/g, "").length < 10)
            nextErrors.phone = "Informe um telefone válido.";
        if (!form.city.trim()) nextErrors.city = "Informe a cidade.";
        if (!form.state.trim()) nextErrors.state = "Informe o estado.";
        if (!form.product) nextErrors.product = "Selecione um produto de interesse.";
        if (!consent) nextErrors.consent = "É necessário concordar com a Política de Privacidade.";

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            setStatus({ error: true, text: "Revise os campos destacados." });
            return;
        }
        setStatus({
            error: false,
            text: "Solicitação enviada! Nossa equipe entrará em contato.",
        });
        setForm(EMPTY_FORM);
        setConsent(false);
        setAttachments([]);
    };

    return (
        <form
            noValidate
            onSubmit={submit}
            className="flex flex-col rounded-3xl border border-border-gray bg-white p-5 shadow-[0px_2px_8px_0px_#0F263814] lg:p-[34px]"
        >
            <h2 className="text-700-24 text-primary-blue lg:text-700-28">
                Solicitar orçamento rápido
            </h2>
            <p className="mt-2 text-400-14 text-neutral-gray">
                Conte um pouco sobre o seu projeto para nossa equipe.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                    <span className="text-600-14 text-graphite">Nome</span>
                    <input
                        className={INPUT_CLASS}
                        placeholder="Seu nome"
                        value={form.name}
                        onChange={(event) => setField("name", event.target.value)}
                    />
                    {errors.name && <span className="text-400-12 text-red-600">{errors.name}</span>}
                </label>
                <label className="flex flex-col gap-2">
                    <span className="text-600-14 text-graphite">Telefone</span>
                    <input
                        className={INPUT_CLASS}
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={form.phone}
                        onChange={(event) => setField("phone", event.target.value)}
                    />
                    {errors.phone && (
                        <span className="text-400-12 text-red-600">{errors.phone}</span>
                    )}
                </label>
                <label className="flex flex-col gap-2">
                    <span className="text-600-14 text-graphite">Cidade</span>
                    <input
                        className={INPUT_CLASS}
                        placeholder="Ex.: São Paulo"
                        value={form.city}
                        onChange={(event) => setField("city", event.target.value)}
                    />
                    {errors.city && <span className="text-400-12 text-red-600">{errors.city}</span>}
                </label>
                <label className="flex flex-col gap-2">
                    <span className="text-600-14 text-graphite">Estado</span>
                    <select
                        className={`${INPUT_CLASS} cursor-pointer`}
                        value={form.state}
                        onChange={(event) => setField("state", event.target.value)}
                    >
                        <option value="">Ex.: SP</option>
                        {STATES.map((uf) => (
                            <option key={uf} value={uf}>
                                {uf}
                            </option>
                        ))}
                    </select>
                    {errors.state && (
                        <span className="text-400-12 text-red-600">{errors.state}</span>
                    )}
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className="text-600-14 text-graphite">Produto de interesse</span>
                    <select
                        className={`${INPUT_CLASS} cursor-pointer`}
                        value={form.product}
                        onChange={(event) => setField("product", event.target.value)}
                    >
                        <option value="">Selecione um produto</option>
                        {CATALOG_PRODUCTS.map((product) => (
                            <option key={product.slug} value={product.name}>
                                {product.name}
                            </option>
                        ))}
                    </select>
                    {errors.product && (
                        <span className="text-400-12 text-red-600">{errors.product}</span>
                    )}
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className="text-600-14 text-graphite">Mensagem</span>
                    <textarea
                        className={`${INPUT_CLASS} resize-none`}
                        rows={4}
                        placeholder="Conte brevemente sobre o projeto"
                        value={form.message}
                        onChange={(event) => setField("message", event.target.value)}
                    />
                </label>
            </div>

            <label
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                    event.preventDefault();
                    addFiles(event.dataTransfer.files);
                }}
                className="mt-5 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border-gray bg-off-white px-4 py-5 text-center transition-colors hover:border-cp-life-cyan"
            >
                <span className="text-600-14 text-primary-blue">
                    Anexar fotos / planta / projeto
                </span>
                <span className="text-400-12 text-neutral-gray">
                    Arraste os arquivos aqui ou clique para anexar
                </span>
                <input
                    type="file"
                    accept="image/*,.pdf"
                    multiple
                    className="hidden"
                    onChange={(event) => {
                        addFiles(event.target.files);
                        event.target.value = "";
                    }}
                />
            </label>

            {attachments.length > 0 && (
                <ul className="mt-3 flex flex-col gap-2">
                    {attachments.map((file, index) => (
                        <li
                            key={`${file.name}-${index}`}
                            className="flex items-center justify-between gap-2 rounded-lg border border-border-gray px-3 py-2"
                        >
                            <span className="min-w-0 flex-1 truncate text-400-14 text-graphite">
                                {file.name}
                            </span>
                            <button
                                type="button"
                                aria-label={`Remover ${file.name}`}
                                onClick={() =>
                                    setAttachments(
                                        attachments.filter((_, fileIndex) => fileIndex !== index),
                                    )
                                }
                                className="shrink-0 cursor-pointer rounded-full p-1 hover:bg-off-white"
                            >
                                <X aria-hidden="true" className="h-4 w-4 text-neutral-gray" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-6">
                <label className="flex items-start gap-3">
                    <input
                        type="checkbox"
                        checked={consent}
                        onChange={(event) => setConsent(event.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-primary-blue"
                    />
                    <span className="text-400-14 text-neutral-gray">
                        Concordo com o tratamento dos meus dados conforme a{" "}
                        <Link href="/" className="text-primary-blue underline">
                            Política de Privacidade
                        </Link>
                        .
                    </span>
                </label>
                {errors.consent && (
                    <span className="mt-1 block text-400-12 text-red-600">
                        {errors.consent}
                    </span>
                )}
            </div>

            {status && (
                <p
                    role={status.error ? "alert" : "status"}
                    className={`mt-5 text-400-14 ${
                        status.error ? "text-red-600" : "text-primary-blue"
                    }`}
                >
                    {status.text}
                </p>
            )}

            <button
                type="submit"
                className="mt-6 w-full cursor-pointer rounded-xl bg-cp-life-cyan px-5 py-3.5 text-600-16 text-deep-blue transition-colors hover:bg-primary-blue hover:text-off-white"
            >
                Enviar solicitação
            </button>
        </form>
    );
}
