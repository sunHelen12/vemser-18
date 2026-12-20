import Link from "next/link";
import Image from "next/image";
import { links } from "@/lib/links";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/tuxinho/avatar.webp"
            alt="Avatar do Pinguim Tuxinho"
            width={40}
            height={40}
            className="rounded-full bg-background"
          />
          <span className="text-xl font-bold text-foreground">TuxinhoDev</span>
        </Link>
        <ul className="flex gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-muted hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
