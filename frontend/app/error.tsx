"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/errors/ApiError";
import { ROUTES } from "@/lib/config/constants";
import Button from "@/components/Button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const router = useRouter();

    useEffect(() => {
        console.error("Global Error caught:", error);
    }, [error]);

    const apiError = ApiError.restore(error);
    const code = apiError.statusCode || 500;

    return (
        <div className="font-sans flex flex-col items-center justify-center h-[calc(100vh-160px)] px-4 text-center bg-background">
            <h1 className="text-9xl font-bold text-primary mb-4">
                {code === 0 ? "503" : code}
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {apiError.getUserTitle()}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mb-10 leading-relaxed">
                {apiError.getUserMessage()}
            </p>

            <Button
                variant="primary"
                size="lg"
                onClick={() => router.push(ROUTES.home)}
                className="flex items-center gap-2"
            >
                <HomeIcon className="w-5 h-5" />
                Volver al Inicio
            </Button>
        </div>
    );
}

function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
    );
}
