
import React, { useState } from 'react';
import { FormGroup, Input, Textarea, ActionButton } from '../ui/FormControls';

interface ProductFormProps {
    onSubmit: (prompt: string) => Promise<void>;
    isLoading: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, isLoading }) => {
    const [productDesc, setProductDesc] = useState('');
    const [background, setBackground] = useState('');
    const [lighting, setLighting] = useState('');
    const [angle, setAngle] = useState('');
    const [focus, setFocus] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!productDesc) {
            alert("La descripción del producto es obligatoria.");
            return;
        }

        const promptParts = [
            `Una fotografía de producto de alta resolución, con iluminación de estudio, de "${productDesc}"`,
            background && `sobre ${background}`,
            lighting && `la iluminación es ${lighting}`,
            angle && `el ángulo de la cámara es un ${angle}`,
            focus && `con un enfoque nítido en ${focus}`,
            'ultra-realista'
        ];
        
        const prompt = promptParts.filter(Boolean).join(', ') + '.';
        onSubmit(prompt);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormGroup label="Descripción del Producto" htmlFor="product-desc">
                <Textarea id="product-desc" value={productDesc} onChange={e => setProductDesc(e.target.value)} placeholder="Ej: una botella de perfume de vidrio esmerilado" required />
            </FormGroup>
            <FormGroup label="Fondo / Superficie" htmlFor="product-bg">
                <Input id="product-bg" value={background} onChange={e => setBackground(e.target.value)} placeholder="Ej: sobre una superficie de mármol blanco" />
            </FormGroup>
            <FormGroup label="Configuración de Iluminación" htmlFor="product-lighting">
                <Input id="product-lighting" value={lighting} onChange={e => setLighting(e.target.value)} placeholder="Ej: de estudio suave para resaltar texturas" />
            </FormGroup>
            <FormGroup label="Ángulo de Cámara" htmlFor="product-angle">
                <Input id="product-angle" value={angle} onChange={e => setAngle(e.target.value)} placeholder="Ej: ángulo bajo para mostrar su elegancia" />
            </FormGroup>
            <FormGroup label="Detalle de Enfoque Principal" htmlFor="product-focus">
                <Input id="product-focus" value={focus} onChange={e => setFocus(e.target.value)} placeholder="Ej: el logotipo grabado en la tapa" />
            </FormGroup>
            <ActionButton type="submit" isLoading={isLoading}>Generar</ActionButton>
        </form>
    );
};
