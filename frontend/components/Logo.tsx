import { Cat } from "lucide-react";

interface LogoProps {
    className?: string;
    iconSize?: number;
    textSize?: string;
}

export default function Logo({
    className = "",
    iconSize = 24,
    textSize = "text-xl"
}: LogoProps) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <Cat size={iconSize} className="text-primary" />
            <span className={`${textSize} font-semibold text-foreground`}>
                Salud Animal
            </span>
        </div>
    );
}
