'use client';

import React from 'react';
import Button from '@/components/Button';
import type { Pet } from '../../types';

interface Props {
    initialData?: Pet;
    isLoading: boolean;
    error: string | null;
    previewUrl: string | null;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCancel: () => void;
}

/**
 * Senior Note:
 * Componente Puramente Presentacional.
 * No maneja estados internos complejos, todo viene del hook usePetForm.
 */
export default function PetForm({
    initialData,
    isLoading,
    error,
    previewUrl,
    onSubmit,
    onFileChange,
    onCancel
}: Props) {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
            {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-xl">
                    {error}
                </div>
            )}

            {/* Photo Upload */}
            <div className="flex flex-col items-center gap-4">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 bg-gray-50 group">
                    {previewUrl ? (
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    )}
                    <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <span className="text-white text-xs uppercase tracking-wider">Cambiar</span>
                        <input type="file" accept="image/*" className="hidden" onChange={onFileChange} />
                    </label>
                </div>
                <p className="text-xs text-gray-400">Sube una foto de tu mascota</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                    <label className="text-sm font-bold text-heading">Nombre</label>
                    <input
                        name="name"
                        type="text"
                        required
                        defaultValue={initialData?.name}
                        placeholder="Ej. Max"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>

                {/* Race */}
                <div className="space-y-1">
                    <label className="text-sm font-bold text-heading">Raza</label>
                    <input
                        name="race"
                        type="text"
                        required
                        defaultValue={initialData?.race}
                        placeholder="Ej. Golden Retriever"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>

                {/* Type */}
                <div className="space-y-1">
                    <label className="text-sm font-bold text-heading">Tipo</label>
                    <select
                        name="type"
                        required
                        defaultValue={initialData?.type.toLowerCase() || 'perro'}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                    >
                        <option value="perro">Perro</option>
                        <option value="gato">Gato</option>
                        <option value="exótico">Exótico</option>
                    </select>
                </div>

                {/* Gender */}
                <div className="space-y-1">
                    <label className="text-sm font-bold text-heading">Género</label>
                    <div className="grid grid-cols-2 gap-2">
                        <label className="relative">
                            <input type="radio" name="gender" value="macho" defaultChecked={initialData?.gender !== 'Hembra'} className="peer hidden" />
                            <div className="w-full py-3 text-center rounded-2xl border border-gray-100 bg-gray-50 peer-checked:bg-primary/5 peer-checked:border-primary peer-checked:text-primary transition-all cursor-pointer font-bold text-sm">
                                Macho
                            </div>
                        </label>
                        <label className="relative">
                            <input type="radio" name="gender" value="hembra" defaultChecked={initialData?.gender === 'Hembra'} className="peer hidden" />
                            <div className="w-full py-3 text-center rounded-2xl border border-gray-100 bg-gray-50 peer-checked:bg-primary/5 peer-checked:border-primary peer-checked:text-primary transition-all cursor-pointer font-bold text-sm">
                                Hembra
                            </div>
                        </label>
                    </div>
                </div>

                {/* Weight */}
                <div className="space-y-1">
                    <label className="text-sm font-bold text-heading">Peso (kg)</label>
                    <input
                        name="weight"
                        type="number"
                        step="0.1"
                        required
                        defaultValue={initialData?.weight.replace(' kg', '')}
                        placeholder="Ej. 12.5"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>

                {/* Birth Date */}
                <div className="space-y-1">
                    <label className="text-sm font-bold text-heading">Fecha de Nacimiento</label>
                    <input
                        name="birthDate"
                        type="date"
                        required
                        defaultValue={initialData?.birthDate}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>
            </div>

            {/* Sterilized */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <input
                    id="sterilized"
                    name="sterilized"
                    type="checkbox"
                    value="true"
                    defaultChecked={initialData?.isSterilized}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="sterilized" className="text-sm font-bold text-heading">¿Está esterilizado/a?</label>
            </div>

            <div className="flex gap-3 pt-4">
                <Button type="button" variant="secondary" onClick={onCancel} className="flex-2 rounded-2xl">
                    Cancelar
                </Button>
                <Button type="submit" isLoading={isLoading} className="flex-2 rounded-2xl shadow-lg shadow-primary/20">
                    {initialData ? 'Guardar Cambios' : 'Añadir Mascota'}
                </Button>
            </div>
        </form>
    );
}
