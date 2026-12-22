import Link from "next/link";

const NAV_LINKS = [
  { label: "Produtos", href: "/products" },
  { label: "Soluções", href: "/products" },
  { label: "A CP Life", href: "/about" },
  { label: "Projetos", href: "/projects" },
  { label: "Blog", href: "/" },
  { label: "Contato", href: "/contact" },
];

const navLinkClass =
  "text-400-14 text-graphite hover:text-primary-blue hover:underline cursor-pointer select-none transition-colors duration-300 ease-in-out";

export default function Header() {
  return (
    <header className=" w-full px-14 py-1 flex flex-row items-center justify-between h-20">
      <Link href="/" aria-label="CP Life — página inicial">
        <img
          src="/imgs/logo.svg"
          alt="CP Life"
          width={102}
          height={36}
          className="g-full w-fit select-none "
        />
      </Link>
      <span className="flex flex-row gap-5 w-fit items-center justify-center ">
        <nav className="flex-row gap-5 items-center justify-center lg:flex hidden ">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/simulator"
          className="bg-primary-blue rounded-xl px-4 py-3 gap-2 w-fit text-400-12 md:text-600-14 cursor-pointer text-off-white"
        >
          Simule seu projeto
        </Link>
      </span>
    </header>
  );
}
