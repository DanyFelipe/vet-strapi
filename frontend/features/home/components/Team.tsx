// src/features/home/components/Team.tsx
import { TeamSection } from "../types";
import Image from "next/image";

interface Props {
    team: TeamSection;
}

export default function Team({ team }: Props) {
    const { title, cards } = team;

    return (
        <section className="font-sans bg-secondary-background py-24 px-6">
            <div className="max-w-6xl mx-auto animate-fade-in">
                {/* Section Title */}
                <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-20 tracking-tight">
                    {title}
                </h2>

                {/* Team Members Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {cards.map(({ id, name, profession, photo }) => (
                        <div key={id} className="flex flex-col items-center group">
                            {/* Avatar Container with circular border and glow effect */}
                            <div className="relative w-48 h-48 mb-8">
                                {/* Outer Glow/Border ring */}
                                <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110 group-hover:scale-115 group-hover:border-primary/40 transition-all duration-500 shadow-[0_0_20px_rgba(var(--primary-rgb),0.1)] group-hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.2)]" />

                                {/* Inner White Ring */}
                                <div className="absolute inset-2 rounded-full bg-white z-10" />

                                {/* Main Avatar Circle */}
                                <div className="absolute inset-2 rounded-full overflow-hidden z-20 bg-muted">
                                    {photo?.url ? (
                                        <Image
                                            src={photo.url}
                                            alt={photo.alternativeText || name}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    ) : (
                                        <div className="flex items-center justify-center h-full w-full bg-secondary/10">
                                            <span className="text-5xl opacity-20">👤</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Member Info */}
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                                    {name}
                                </h3>
                                <p className="text-primary font-medium text-sm tracking-wide">
                                    {profession}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
