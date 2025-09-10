
import React, { useState } from 'react';
import { FormGroup, Input, Textarea, ActionButton } from '../ui/FormControls';

interface PhotorealisticFormProps {
    onSubmit: (prompt: string) => Promise<void>;
    isLoading: boolean;
}

export const PhotorealisticForm: React.FC<PhotorealisticFormProps> = ({ onSubmit, isLoading }) => {
    const [subject, setSubject] = useState('');
    const [action, setAction] = useState('');
    const [environment, setEnvironment] = useState('');
    const [lighting, setLighting] = useState('');
    const [mood, setMood] = useState('');
    const [camera, setCamera] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!subject) {
            alert("El sujeto principal es obligatorio.");
            return;
        }

        const promptParts = [
            `Una foto fotorrealista de "${subject}"`,
            action && `${action}`,
            environment && `ubicado en ${environment}`,
            lighting && `iluminado por ${lighting}`,
            mood && `creando una atmósfera ${mood}`,
            camera && `capturado con detalles de ${camera}`
        ];
        
        const prompt = promptParts.filter(Boolean).join(', ') + '.';
        onSubmit(prompt);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormGroup label="Sujeto Principal" htmlFor="subject">
                <Textarea id="subject" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Ej: un detective anciano con gabardina" required />
            </FormGroup>
            <FormGroup label="Acción o Expresión" htmlFor="action">
                <Input id="action" value={action} onChange={e => setAction(e.target.value)} placeholder="Ej: mirando por una ventana lluviosa" />
            </FormGroup>
            <FormGroup label="Entorno" htmlFor="environment">
                <Input id="environment" value={environment} onChange={e => setEnvironment(e.target.value)} placeholder="Ej: en una oficina oscura de los años 40" />
            </FormGroup>
            <FormGroup label="Iluminación" htmlFor="lighting">
                <Input id="lighting" value={lighting} onChange={e => setLighting(e.target.value)} placeholder="Ej: la luz de una lámpara de escritorio" />
            </FormGroup>
            <FormGroup label="Atmósfera / Ánimo" htmlFor="mood">
                <Input id="mood" value={mood} onChange={e => setMood(e.target.value)} placeholder="Ej: melancólica y pensativa" />
            </FormGroup>
            <FormGroup label="Detalles de Cámara (opcional)" htmlFor="camera">
                <Input id="camera" value={camera} onChange={e => setCamera(e.target.value)} placeholder="Ej: Lente de 85mm, f/1.8" />
            </FormGroup>
            <ActionButton type="submit" isLoading={isLoading}>Generar</ActionButton>
        </form>
    );
};
