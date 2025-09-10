
import React, { useState } from 'react';
import { FormGroup, Input, ActionButton } from '../ui/FormControls';
import { ImageUpload } from '../ui/ImageUpload';

interface InpaintingFormProps {
    onSubmit: (prompt: string, images: string[]) => Promise<void>;
    isLoading: boolean;
}

export const InpaintingForm: React.FC<InpaintingFormProps> = ({ onSubmit, isLoading }) => {
    const [images, setImages] = useState<string[]>([]);
    const [mask, setMask] = useState('');
    const [change, setChange] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (images.length === 0) {
            alert("Por favor, sube una imagen primero.");
            return;
        }
        if (!mask || !change) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        const prompt = `change only the "${mask}" to "${change}". Keep everything else in the image exactly the same.`;
        onSubmit(prompt, images);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">1. Sube la imagen.</p>
                 <ImageUpload onImagesUploaded={setImages} />
            </div>
            <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">2. Indica qué parte quieres cambiar.</p>
                <FormGroup label="Elemento a modificar" htmlFor="mask-input">
                    <Input id="mask-input" value={mask} onChange={e => setMask(e.target.value)} placeholder="Ej: el cielo, la camisa del hombre" />
                </FormGroup>
            </div>
            <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">3. Describe el cambio.</p>
                <FormGroup label="Nuevo elemento o descripción" htmlFor="change-input">
                    <Input id="change-input" value={change} onChange={e => setChange(e.target.value)} placeholder="Ej: un atardecer tormentoso, de color rojo" />
                </FormGroup>
            </div>
            <ActionButton type="submit" isLoading={isLoading} disabled={images.length === 0}>Aplicar Retoque</ActionButton>
        </form>
    );
};
