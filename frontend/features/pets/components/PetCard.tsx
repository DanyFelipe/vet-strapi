import Image from 'next/image';
import type { Pet } from '@/features/pets/types';
import Button from '@/components/Button';

interface Props {
    pet: Pet;
    onEditClick?: (pet: Pet) => void;
}

export default function PetCard({ pet, onEditClick }: Props) {
    const { name, race, photoUrl } = pet;

    return (
        <div className="bg-white rounded-2xl p-8 flex flex-col items-center shadow-sm border border-gray-50 hover:shadow-md transition-all duration-300 group">
            {/* Image Container */}
            <div className="relative w-48 h-48 mb-8 group">
                {/* Outer Glow / Border Ring */}
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110 group-hover:scale-115 group-hover:border-primary/40 transition-all duration-500 shadow-[0_0_20px_rgba(var(--primary-rgb),0.1)] group-hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.2)]" />

                {/* Inner White Ring */}
                <div className="absolute inset-2 rounded-full bg-white z-10" />

                {/* Main Avatar Circle */}
                <div className="absolute inset-2 rounded-full overflow-hidden z-20 bg-gray-100">
                    {photoUrl ? (
                        <Image
                            src={photoUrl}
                            alt={name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                            sizes="128px"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full w-full bg-secondary/10">
                            <span className="text-5xl opacity-20">👤</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Pet Info */}
            <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-heading mb-1">{name}</h3>
                <p className="text-sm font-medium text-primary/70">{race}</p>
            </div>

            {/* Actions */}
            <div className="w-full space-y-3 mt-auto">
                <Button
                    variant="primary"
                    className="w-full rounded-full text-sm font-bold shadow-sm"
                >
                    Ver Perfil
                </Button>
                <Button
                    variant="secondary"
                    className="w-full rounded-full text-sm font-bold"
                    onClick={() => onEditClick?.(pet)}
                >
                    <div className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        Editar
                    </div>
                </Button>
            </div>
        </div>
    );
}
