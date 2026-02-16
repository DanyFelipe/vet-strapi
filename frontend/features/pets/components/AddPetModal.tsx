'use client';

import PetForm from './PetForm/PetForm';
import { usePetForm } from '../hooks/usePetForm';
import { useModal } from '@/lib/hooks/useModal';
import type { Pet } from '../types';
import Button from '@/components/Button';
import { Trash2, X } from 'lucide-react';


interface Props {
    isOpen: boolean;
    initialData?: Pet;
    onClose: () => void;
    onSuccess: (pet: Pet) => void;
    onDeleteClick?: () => void;
    isDeleting?: boolean;
}

export default function AddPetModal({
    isOpen,
    initialData,
    onClose,
    onSuccess,
    onDeleteClick,
    isDeleting
}: Props) {

    const isEditMode = Boolean(initialData);

    const {
        handleSubmit,
        handleFileChange,
        isLoading,
        error,
        previewUrl,
    } = usePetForm({
        initialData,
        onSuccess: (pet) => {
            onSuccess(pet);
            onClose();
        },
    });

    /**
     * Manejo global del modal (ESC, scroll lock, etc.)
     */
    useModal(isOpen, onClose);

    /**
     * No renderizar nada si el modal está cerrado
     */
    if (!isOpen) return null;

    return (
        <div className="font-sans fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal - CON SCROLL */}
            <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl animate-fade-in zoom-in-95 flex flex-col max-h-[90vh]">
                {/* Header - FIJO */}
                <div className="flex-shrink-0 p-6 pb-4 border-b border-gray-100">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground tracking-tight">
                                {isEditMode ? 'Editar mascota' : 'Añadir nueva mascota'}
                            </h2>
                            <div className="h-1 w-12 bg-primary rounded-full mt-2" />
                        </div>
                        
                        <div className="flex items-center gap-2">
                            {initialData?.id && onDeleteClick && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="hover:bg-red-50 hover:text-red-600"
                                    icon={Trash2}
                                    iconOnly
                                    isLoading={isDeleting}
                                    onClick={onDeleteClick}
                                    aria-label="Eliminar mascota"
                                />
                            )}
                            <Button
                                variant="ghost"
                                size="sm"
                                icon={X}
                                iconOnly
                                onClick={onClose}
                                aria-label="Cerrar modal"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 pt-4">
                    <PetForm
                        initialData={initialData}
                        onSubmit={handleSubmit}
                        onFileChange={handleFileChange}
                        isLoading={isLoading}
                        error={error}
                        previewUrl={previewUrl}
                        onCancel={onClose}
                    />
                </div>
            </div>
        </div>
    );
}