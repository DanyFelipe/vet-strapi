'use client';

import { useState } from 'react';
import { usePets } from '@/features/pets/hooks/usePets';
import { usePetDelete } from '@/features/pets/hooks/usePetDelete';
import PetsList from './PetsList';
import AddPetModal from './AddPetModal';
import Button from '@/components/Button';
import ConfirmModal from '@/components/ConfirmModal';
import { Pet } from '../types';

/**
 * Representa el estado del formulario de mascotas.
 * - create → crear nueva mascota
 * - edit   → editar mascota existente
 */
type PetFormState =
    | { mode: 'create' }
    | { mode: 'edit'; pet: Pet };

export default function Pets() {
    const { pets, isLoading, error, refetch } = usePets();
    const { deletePet, isDeleting, error: deleteError } = usePetDelete();

    /**
     * Estado que controla:
     * - si el modal está abierto
     * - en qué modo (create / edit)
     */
    const [petFormState, setPetFormState] = useState<PetFormState | null>(null);

    /**
     * Estado para confirmar eliminación
     */
    const [petToDelete, setPetToDelete] = useState<Pet | null>(null);

    if (error) {
        throw error;
    }

    /* -------------------- Modal actions -------------------- */

    const openCreatePetModal = () => {
        setPetFormState({ mode: 'create' });
    };

    const openEditPetModal = (pet: Pet) => {
        setPetFormState({ mode: 'edit', pet });
    };

    const closePetModal = () => {
        setPetFormState(null);
    };

    const handleSuccess = () => {
        closePetModal();
        setPetToDelete(null); // Reset confirm state
        refetch();
    };

    const handleDeleteConfirm = () => {
        if (petToDelete?.documentId) {
            deletePet(petToDelete.documentId, handleSuccess);
        }
    };

    /* ------------------------------------------------------- */

    return (
        <div className="font-sans bg-secondary-background min-h-screen py-12 px-6">
            <div className="max-w-7xl mx-auto w-full animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-5xl font-bold text-foreground mb-6 tracking-tight">
                            Mis Mascotas
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-4xl leading-relaxed">
                            Gestiona la información de tus compañeros fieles
                        </p>
                    </div>

                    <Button
                        variant="primary"
                        size="md"
                        className="shadow-lg"
                        onClick={openCreatePetModal}
                    >
                        Añadir nueva mascota
                    </Button>
                </div>

                {/* Pets Grid */}
                <PetsList
                    pets={pets}
                    isLoading={isLoading}
                    onOpenEditModal={openEditPetModal}
                />

                {/* Modal de Crear/Editar */}
                <AddPetModal
                    isOpen={petFormState !== null}
                    onClose={closePetModal}
                    onSuccess={handleSuccess}
                    onDeleteClick={() =>
                        petFormState?.mode === 'edit' &&
                        setPetToDelete(petFormState.pet)
                    }
                    initialData={petFormState?.mode === 'edit' ? petFormState.pet : undefined}
                    isDeleting={isDeleting}
                />

                {/* Modal de Confirmación*/}
                <ConfirmModal
                    isOpen={petToDelete !== null}
                    onClose={() => setPetToDelete(null)}
                    onConfirm={handleDeleteConfirm}
                    title="¿Eliminar Mascota?"
                    message={`¿Estás seguro de que quieres eliminar a ${petToDelete?.name}? Esta acción no se puede deshacer.`}
                    confirmLabel="Sí, eliminar"
                    isLoading={isDeleting}
                    error={deleteError}
                    variant="danger"
                />
            </div>
        </div>
    );
}
