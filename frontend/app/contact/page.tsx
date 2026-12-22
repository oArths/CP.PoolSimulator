import Image from "next/image";
import Link from "next/link";
import {
    Clock,
    Handshake,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from "lucide-react";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import ContactForm from "@/app/components/contactForm";

export const metadata = {
    title: "Contato | CP Life",
};

const CHANNELS = [
    {
        icon: Phone,
        label: "Telefones",
        value: "11 5510-1952 • 11 99494-3003",
        href: "/",
    },
    {
        icon: MessageCircle,
        label: "WhatsApp",
        value: "11 5510-1952",
        href: "/",
    },
    {
        icon: Mail,
        label: "E-mail",
        value: "contato@cplife.com.br",
        href: "/",
    },
];

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-1">
                <section>
                    <div className="mx-auto w-full max-w-[1440px] px-5 py-10 lg:px-[72px] lg:py-12">
                        <div className="grid gap-10 lg:grid-cols-[520px_1fr] lg:gap-12">
                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-3">
                                    <p className="text-600-12 uppercase tracking-wider text-primary-blue">
                                        Contato direto
                                    </p>
                                    <h1 className="text-800-36 leading-[1.08] tracking-[-0.02em] text-primary-blue lg:text-800-56">
                                        Prefere falar direto com a CP Life?
                                    </h1>
                                    <p className="text-400-16 leading-relaxed text-neutral-gray lg:text-400-18">
                                        Envie as informações essenciais ou escolha um canal de
                                        contato.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-5 rounded-2xl bg-off-white p-6">
                                    {CHANNELS.map((channel) => (
                                        <Link
                                            key={channel.label}
                                            href={channel.href}
                                            className="flex items-start gap-3.5"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-aqua-light text-primary-blue">
                                                <channel.icon
                                                    aria-hidden="true"
                                                    className="h-5 w-5"
                                                />
                                            </span>
                                            <span className="flex flex-col gap-0.5">
                                                <span className="text-400-12 text-neutral-gray">
                                                    {channel.label}
                                                </span>
                                                <span className="text-600-16 text-primary-blue hover:underline">
                                                    {channel.value}
                                                </span>
                                            </span>
                                        </Link>
                                    ))}

                                    <div className="flex items-start gap-3.5 border-t border-border-gray pt-5">
                                        <Clock
                                            aria-hidden="true"
                                            className="mt-0.5 h-5 w-5 shrink-0 text-primary-blue"
                                        />
                                        <div className="flex flex-col gap-1">
                                            <p className="text-600-14 text-primary-blue">
                                                Horário de atendimento
                                            </p>
                                            <p className="text-400-14 leading-relaxed text-neutral-gray">
                                                Seg - Sex: 08h00 - 20h00
                                                <br />
                                                Sáb: 08h00 - 14h00
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3 rounded-2xl border border-border-gray bg-white p-6">
                                    <div>
                                        <h2 className="text-600-16 text-primary-blue">
                                            Localização
                                        </h2>
                                        <p className="mt-0.5 text-400-14 text-neutral-gray">
                                            Encontre o escritório da CP Life e planeje sua visita
                                            com facilidade.
                                        </p>
                                    </div>
                                    <p className="text-600-14 text-primary-blue">Escritório</p>
                                    <p className="text-400-16 leading-relaxed text-graphite">
                                        R. Arquiteto Olavo Redig de Campos, 105, 24º andar
                                        <br />
                                        Chácara Santo Antônio (Zona Sul), São Paulo – SP
                                        <br />
                                        CEP 04711-904
                                    </p>
                                    <p className="text-400-12 text-neutral-gray">
                                        Há estacionamento no conjunto comercial.
                                    </p>
                                    <Link
                                        href="/"
                                        className="inline-flex w-fit items-center gap-1.5 text-600-14 text-primary-blue hover:underline"
                                    >
                                        <MapPin aria-hidden="true" className="h-[18px] w-[18px]" />
                                        Ver no Google Maps
                                    </Link>
                                </div>

                                <div className="overflow-hidden rounded-2xl">
                                    <div className="relative aspect-[520/214] w-full">
                                        <Image
                                            src="/imgs/contact-installation.jpg"
                                            alt="Piscina com cerca de vidro inox instalada ao lado de um jardim"
                                            fill
                                            sizes="(min-width: 1024px) 520px, 100vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="bg-deep-blue px-5 py-3.5 text-off-white">
                                        <p className="text-600-14">
                                            Proteção que se integra ao seu espaço.
                                        </p>
                                        <p className="mt-0.5 text-400-12 text-off-white/80">
                                            Cerca de Vidro Inox • Instalação CP Life
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <ContactForm />

                                <Link
                                    href="/simulator"
                                    className="flex flex-col items-start gap-4 rounded-2xl bg-aqua-light p-6 transition-colors hover:bg-aqua-light/70 sm:flex-row sm:items-center lg:gap-6 lg:px-8"
                                >
                                    <Image
                                        src="/imgs/cepe-mascote.png"
                                        alt="Cepê, mascote da CP Life"
                                        width={128}
                                        height={128}
                                        className="h-28 w-28 shrink-0 object-contain lg:h-32 lg:w-32"
                                    />
                                    <span className="flex flex-col gap-1.5">
                                        <span className="text-600-18 text-primary-blue lg:text-600-20">
                                            Que tal simular seu projeto?
                                        </span>
                                        <span className="text-400-14 leading-relaxed text-neutral-gray lg:text-400-16">
                                            Conheça nosso simulador de cercas antes de solicitar
                                            um orçamento.
                                        </span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-aqua-light">
                    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-7 lg:flex-row lg:items-center lg:justify-between lg:px-[72px]">
                        <div className="flex items-center gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary-blue">
                                <Handshake aria-hidden="true" className="h-7 w-7" />
                            </span>
                            <div>
                                <h2 className="text-600-18 text-primary-blue lg:text-600-20">
                                    Quer representar a CP Life?
                                </h2>
                                <p className="mt-0.5 text-400-14 text-neutral-gray">
                                    Converse com a gente sobre essa oportunidade.
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center rounded-xl border border-primary-blue bg-white px-5 py-3 text-600-14 text-primary-blue transition-colors hover:bg-off-white"
                        >
                            Acessar WhatsApp
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
