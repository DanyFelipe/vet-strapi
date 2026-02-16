import { HeroData } from "../types";
import Button from "@/components/Button";
import Image from 'next/image';

interface Props {
  hero: HeroData;
}

export default function Hero({ hero }: Props) {
  return (
    <section className="w-full bg-secondary-background py-16 md:py-24">
      <div className="font-sans mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row animate-fade-in">

        {/* Lado Izquierdo: Texto y Botones */}
        <div className="flex flex-1 flex-col items-start text-left">
          <h1 className="text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            {hero.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            {/* Botón Primario */}
            <Button variant="primary" size="lg" className="shadow-lg">
              Agendar Cita
            </Button>
            {/* Botón Secundario */}
            <Button variant="secondary" size="lg">
              Ver Servicios
            </Button>
          </div>
        </div>

        {/* Lado Derecho: Imagen con efecto de sombra suave */}
        <div className="relative flex flex-1 justify-center">
          {hero.image?.url && (
            <div className="relative w-full max-w-[600px]">
              <Image
                src={hero.image.url}
                alt={hero.image.alternativeText || "Imagen de la veterinaria"}
                className="rounded-3xl shadow-2xl object-cover aspect-[3/2]"
                width={600}
                height={400}
                priority
              />
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
