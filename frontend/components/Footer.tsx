import Link from "next/link";
import {
    Facebook,
    Instagram,
    Twitter,
    Mail,
    Phone,
    MapPin
} from "lucide-react";
import Logo from "@/components/Logo";
import {
    APP_DESCRIPTION,
    CONTACT,
    SOCIAL_MEDIA,
    ROUTES
} from "@/lib/config/constants";

export default function Footer() {
    const sections = [
        {
            title: "Explorar",
            links: [
                { label: "Inicio", href: ROUTES.home },
                { label: "Mascotas", href: ROUTES.pets },
                { label: "Citas", href: ROUTES.appointments },
                { label: "Servicios", href: ROUTES.services },
            ],
        },
        {
            title: "Servicios Populares",
            links: [
                { label: "Vacunación", href: "#" },
                { label: "Cirugía General", href: "#" },
                { label: "Odontología", href: "#" },
                { label: "Laboratorio", href: "#" },
            ],
        },
    ];

    return (
        <footer className="font-sans bg-background border-t border-foreground/5 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-8">
                        <Link href="/" className="inline-block mb-2">
                            <Logo textSize="text-2xl" />
                        </Link>
                        <p className="text-foreground/70 max-w-xs leading-relaxed">
                            {APP_DESCRIPTION}. Cuidado experto y compasivo para tus compañeros más fieles.
                        </p>
                        <div className="flex gap-4">
                            <a href={SOCIAL_MEDIA.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href={SOCIAL_MEDIA.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href={SOCIAL_MEDIA.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Dynamic Sections */}
                    {sections.map((section) => (
                        <div key={section.title} className="space-y-6">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                                {section.title}
                            </h3>
                            <ul className="space-y-4">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-foreground/60 hover:text-primary transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact Column */}
                    <div className="space-y-6">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                            Contacto
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-foreground/60">
                                <MapPin size={20} className="text-primary mt-1 shrink-0" />
                                <span>{CONTACT.address}</span>
                            </li>
                            <li className="flex items-center gap-3 text-foreground/60">
                                <Phone size={20} className="text-primary shrink-0" />
                                <a href={`tel:${CONTACT.phone}`} className="hover:text-primary transition-colors">
                                    {CONTACT.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-foreground/60">
                                <Mail size={20} className="text-primary shrink-0" />
                                <a href={`mailto:${CONTACT.email}`} className="hover:text-primary transition-colors">
                                    {CONTACT.email}
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/40">
                    <p>© 2026 {ROUTES.home === '/' ? 'Salud Animal' : ''}. Todos los derechos reservados.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-primary transition-colors">Política de Privacidad</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Términos de Servicio</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
