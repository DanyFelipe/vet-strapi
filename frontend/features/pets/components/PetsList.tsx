import PetCard from './PetCard';
import type { Pet } from '../types';

interface PetsListProps {
    pets: Pet[];
    isLoading: boolean;
    onOpenEditModal?: (pet: Pet) => void;
}

export default function PetsList({ pets, isLoading, onOpenEditModal }: PetsListProps) {
    if (isLoading) {
        // Mostrar esqueletos basados en cuántas pets se esperan (mínimo 4, máximo 8)
        const skeletonCount = Math.min(Math.max(pets.length || 4, 4), 8);
        
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto w-full">
                {[...Array(skeletonCount)].map((_, i) => (
                    <div 
                        key={i} 
                        className="bg-white rounded-[2.5rem] p-8 animate-pulse border border-gray-50 shadow-sm flex flex-col items-center"
                    >
                        <div className="w-48 h-48 rounded-full bg-gray-100 mb-8" />
                        <div className="w-32 h-6 bg-gray-100 rounded mb-2" />
                        <div className="w-20 h-4 bg-gray-100 rounded mb-6" />
                        <div className="w-full h-10 bg-gray-100 rounded-full mb-3" />
                        <div className="w-full h-10 bg-gray-100 rounded-full" />
                    </div>
                ))}
            </div>
        );
    }

    if (pets.length === 0) {
        return (
            <div className="text-center py-20 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100 max-w-7xl mx-auto w-full">
                <p className="text-foreground/40 font-medium">No tienes mascotas registradas todavía.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto w-full">
            {pets.map((pet) => (
                <PetCard 
                    key={pet.documentId}  // ← Usar documentId en lugar de id
                    pet={pet} 
                    onEditClick={onOpenEditModal}  // ← Pasar el callback
                />
            ))}
        </div>
    );
}