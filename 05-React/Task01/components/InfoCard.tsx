import type { ReactNode } from "react";

type InfoCardsProps = {
    titulo: string;
    children: ReactNode;
}

export default function InfoCard({ titulo, children }: InfoCardsProps) {
    return (
        <article className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl font-bold text-foreground">{titulo}</h3>
            <div className="mt-2 text-muted">{children}</div>
        </article>
    );
}