import Image from "next/image";
import Link from "next/link";

type TopicCardProps = {
  titulo: string;
  descricao: string;
  href: string;
  capa: string;
};

export default function TopicCard({ titulo, descricao, href, capa }: TopicCardProps) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-xl border border-border bg-surface transition hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="relative aspect-video">
        <Image
          src={capa}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-foreground group-hover:text-accent">
          {titulo}
        </h3>
        <p className="mt-1 text-sm text-muted">{descricao}</p>
      </div>
    </Link>
  );
}
