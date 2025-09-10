
import React, { useState } from 'react';
import { FormGroup, Input, Textarea, Select, ActionButton } from '../ui/FormControls';

interface MinimalistFormProps {
    onSubmit: (prompt: string) => Promise<void>;
    isLoading: boolean;
}

export const MinimalistForm: React.FC<MinimalistFormProps> = ({ onSubmit, isLoading }) => {
    const [subject, setSubject] = useState('');
    const [position, setPosition] = useState('centrado');
    const [background, setBackground] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!subject || !background) {
            alert("El sujeto y el color de fondo son obligatorios.");
            return;
        }

        const prompt = `Una composición minimalista de un solo objeto: "${subject}", posicionado ${position} del encuadre. El fondo es un lienzo vasto y vacío de color ${background}, creando un espacio negativo significativo. Iluminación suave y sutil.`;
        onSubmit(prompt);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormGroup label="Sujeto Único" htmlFor="minimal-subject">
                <Textarea id="minimal-subject" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Ej: una sola hoja de monstera, una taza de café" required />
            </FormGroup>
            <FormGroup label="Posición del Sujeto" htmlFor="minimal-position">
                <Select id="minimal-position" value={position} onChange={e => setPosition(e.target.value)}>
                    <option value="centrado">Centrado</option>
                    <option value="en la esquina inferior derecha">Esquina inferior derecha</option>
                    <option value="en la esquina superior izquierda">Esquina superior izquierda</option>
                    <option value="en el tercio izquierdo">Tercio izquierdo</option>
                    <option value="en el tercio derecho">Tercio derecho</option>
                </Select>
            </FormGroup>
            <FormGroup label="Color de Fondo" htmlFor="minimal-bg">
                <Input id="minimal-bg" value={background} onChange={e => setBackground(e.target.value)} placeholder="Ej: azul pastel, gris claro, blanco" required />
            </FormGroup>
            <p className="text-xs text-gray-500 bg-gray-100 p-2 rounded-md mb-4">El resultado será una composición limpia con mucho espacio negativo.</p>
            <ActionButton type="submit" isLoading={isLoading}>Generar</ActionButton>
        </form>
    );
};
