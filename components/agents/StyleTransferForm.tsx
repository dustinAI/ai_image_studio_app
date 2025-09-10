
import React, { useState } from 'react';
import { FormGroup, Input, ActionButton } from '../ui/FormControls';
import { ImageUpload } from '../ui/ImageUpload';

interface StyleTransferFormProps {
    onSubmit: (prompt: string, images: string[]) => Promise<void>;
    isLoading: boolean;
}

export const StyleTransferForm: React.FC<StyleTransferFormProps> = ({ onSubmit, isLoading }) => {
    const [images, setImages] = useState<string[]>([]);
    const [style, setStyle] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (images.length === 0) {
            alert("Por favor, sube una imagen primero.");
            return;
        }
        if (!style) {
            alert("Por favor, describe el estilo artístico.");
            return;
        }
        
        const prompt = `Transform the provided photograph into the artistic style of "${style}". Preserve the original composition.`;
        onSubmit(prompt, images);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">1. Sube la imagen original.</p>
                 <ImageUpload onImagesUploaded={setImages} />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-700 mb-1.5">2. Describe el nuevo estilo artístico.</p>
                <FormGroup label="Estilo deseado" htmlFor="style-input">
                    <Input id="style-input" value={style} onChange={e => setStyle(e.target.value)} placeholder="Ej: al estilo de Van Gogh, arte ciberpunk" />
                </FormGroup>
            </div>
            <ActionButton type="submit" isLoading={isLoading} disabled={images.length === 0}>Aplicar Estilo</ActionButton>
        </form>
    );
};
