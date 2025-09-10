
import React, { useState } from 'react';
import { FormGroup, Input, Textarea, ActionButton } from '../ui/FormControls';

interface ImageWithTextFormProps {
    onSubmit: (prompt: string) => Promise<void>;
    isLoading: boolean;
}

export const ImageWithTextForm: React.FC<ImageWithTextFormProps> = ({ onSubmit, isLoading }) => {
    const [imageDesc, setImageDesc] = useState('');
    const [exactText, setExactText] = useState('');
    const [fontStyle, setFontStyle] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!imageDesc || !exactText || !fontStyle) {
            alert("Todos los campos son obligatorios.");
            return;
        }

        const prompt = `Genera una imagen de "${imageDesc}", que incluya de forma prominente y clara el texto "${exactText}". El texto debe tener un estilo de "${fontStyle}".`;
        onSubmit(prompt);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormGroup label="Describe la imagen de fondo" htmlFor="desc-texto">
                <Textarea id="desc-texto" value={imageDesc} onChange={e => setImageDesc(e.target.value)} placeholder="Ej: un letrero de neón en una pared de ladrillos" required />
            </FormGroup>
            <FormGroup label="Texto exacto a incluir" htmlFor="texto-exacto">
                <Input id="texto-exacto" value={exactText} onChange={e => setExactText(e.target.value)} placeholder="Ej: 'Cyber Dreams'" required />
            </FormGroup>
            <FormGroup label="Describe el estilo de la fuente" htmlFor="estilo-fuente">
                <Input id="estilo-fuente" value={fontStyle} onChange={e => setFontStyle(e.target.value)} placeholder="Ej: letras de neón rosa brillantes" required />
            </FormGroup>
             <div className="mt-6">
                <ActionButton type="submit" isLoading={isLoading}>Generar</ActionButton>
            </div>
        </form>
    );
};
