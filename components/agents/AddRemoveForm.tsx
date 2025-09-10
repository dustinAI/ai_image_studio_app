
import React, { useState } from 'react';
import { FormGroup, Input, Textarea, Select, ActionButton } from '../ui/FormControls';
import { ImageUpload } from '../ui/ImageUpload';

interface AddRemoveFormProps {
    onSubmit: (prompt: string, images: string[]) => Promise<void>;
    isLoading: boolean;
}

export const AddRemoveForm: React.FC<AddRemoveFormProps> = ({ onSubmit, isLoading }) => {
    const [images, setImages] = useState<string[]>([]);
    const [subject, setSubject] = useState('');
    const [action, setAction] = useState('add');
    const [element, setElement] = useState('');
    const [integration, setIntegration] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (images.length === 0) {
            alert("Por favor, sube una imagen primero.");
            return;
        }
        if (!subject || !element || !integration) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        const prompt = `Using the provided image of "${subject}", please ${action} "${element}" to/from the scene. Ensure the change is ${integration}.`;
        onSubmit(prompt, images);
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <p className="text-sm font-medium text-gray-700 mb-1.5">1. Sube una imagen para empezar.</p>
                <ImageUpload onImagesUploaded={setImages} />
            </div>
            
            <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">2. Completa los campos para una edición precisa.</p>
                <FormGroup label="Sujeto Principal de la Imagen" htmlFor="subject-input">
                    <Input id="subject-input" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Ej: una sala de estar moderna" />
                </FormGroup>
                <FormGroup label="Acción" htmlFor="action-select">
                    <Select id="action-select" value={action} onChange={e => setAction(e.target.value)}>
                        <option value="add">Añadir</option>
                        <option value="remove">Quitar</option>
                        <option value="modify">Modificar</option>
                    </Select>
                </FormGroup>
                <FormGroup label="Elemento" htmlFor="element-input">
                    <Input id="element-input" value={element} onChange={e => setElement(e.target.value)} placeholder="Ej: un gato siamés, el cuadro de la pared" />
                </FormGroup>
                 <FormGroup label="Cómo debe integrarse el cambio" htmlFor="integration-input">
                    <Textarea id="integration-input" value={integration} onChange={e => setIntegration(e.target.value)} placeholder="Ej: de forma realista, respetando la iluminación" />
                </FormGroup>
            </div>
            <p className="text-xs text-gray-500 bg-gray-100 p-2 rounded-md">Sé lo más específico posible para obtener los mejores resultados.</p>
            <ActionButton type="submit" isLoading={isLoading} disabled={images.length === 0}>Aplicar Cambio</ActionButton>
        </form>
    );
};
