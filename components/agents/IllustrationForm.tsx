
import React, { useState } from 'react';
import { FormGroup, Input, Textarea, Checkbox, ActionButton } from '../ui/FormControls';

interface IllustrationFormProps {
    onSubmit: (prompt: string) => Promise<void>;
    isLoading: boolean;
}

export const IllustrationForm: React.FC<IllustrationFormProps> = ({ onSubmit, isLoading }) => {
    const [description, setDescription] = useState('');
    const [style, setStyle] = useState('');
    const [transparentBg, setTransparentBg] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!description || !style) {
            alert("La descripción y el estilo son obligatorios.");
            return;
        }
        
        let prompt = `Genera una ilustración de "${description}" con el estilo de "${style}".`;
        if (transparentBg) {
            prompt += ' El fondo debe ser transparente.';
        }
        
        onSubmit(prompt);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormGroup label="Describe el sujeto principal" htmlFor="desc-ilustracion">
                <Textarea id="desc-ilustracion" value={description} onChange={e => setDescription(e.target.value)} placeholder="Ej: un zorro adorable leyendo un libro" required />
            </FormGroup>
            <FormGroup label="Estilo Visual" htmlFor="estilo-ilustracion">
                <Input id="estilo-ilustracion" value={style} onChange={e => setStyle(e.target.value)} placeholder="Ej: arte vectorial plano, sticker troquelado" required />
            </FormGroup>
            <FormGroup label="Opciones de Fondo" htmlFor="fondo-transparente">
                <Checkbox id="fondo-transparente" label="Solicitar fondo transparente" checked={transparentBg} onChange={e => setTransparentBg(e.target.checked)} />
            </FormGroup>
            <div className="mt-6">
                <ActionButton type="submit" isLoading={isLoading}>Generar</ActionButton>
            </div>
        </form>
    );
};
