// src/features/home/components/Services.tsx
import { ServicesSection } from "../types";
import Image from "next/image";

interface Props {
  services: ServicesSection;
}

export default function Services({ services }: Props) {
  const { title, subtitle, description, cards } = services;

  return (
    <section className="font-sans py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto animate-fade-in">
        {/* Header - Left Aligned as per image */}
        <div className="text-left mb-16">
          <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
            {subtitle}
          </p>
          <h2 className="text-5xl font-bold text-foreground mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl leading-relaxed">
            {description}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ id, title, description, image }) => (
            <div
              key={id}
              className="group flex flex-col bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border-b-4 border-b-primary"
            >
              {/* Card Image - Full width at top */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                {image?.url ? (
                  <Image
                    src={image.url}
                    alt={image.alternativeText || title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full w-full bg-secondary/10">
                    <span className="text-4xl opacity-20">🐾</span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                  {title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
