
import React, { useState } from 'react';
import { FormGroup, Textarea, ActionButton } from '../ui/FormControls';
import { ImageUpload } from '../ui/ImageUpload';

interface AdvancedCompositionFormProps {
    onSubmit: (prompt: string, images: string[]) => Promise<void>;
    isLoading: boolean;
}

export const AdvancedCompositionForm: React.FC<AdvancedCompositionFormProps> = ({ onSubmit, isLoading }) => {
    const [images, setImages] = useState<string[]>([]);
    const [elem1, setElem1] = useState('');
    const [elem2, setElem2] = useState('');
    const [finalScene, setFinalScene] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (images.length < 2) {
            alert("Por favor, sube al menos dos imágenes.");
            return;
        }
        if (!elem1 || !elem2 || !finalScene) {
            alert("Por favor, completa todos los campos de descripción.");
            return;
        }
        
        const prompt = `Create a new image by combining the elements from the provided images. Take the ${elem1} and place it with/on the ${elem2}. The final image should be a ${finalScene}.`;
        onSubmit(prompt, images);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">1. Sube 2 o más imágenes de origen.</p>
                 <ImageUpload onImagesUploaded={setImages} multiple={true} uploadButtonText="Añadir Imagen(es)" />
            </div>
             <div>
                <p className="text-sm font-medium text-gray-700 mb-1.5">2. Describe los elementos a combinar.</p>
                <FormGroup label="Elemento de Imagen 1" htmlFor="comp-elem1">
                    <Textarea id="comp-elem1" value={elem1} onChange={e => setElem1(e.target.value)} placeholder="Ej: el coche rojo deportivo" />
                </FormGroup>
                <FormGroup label="Elemento de Imagen 2" htmlFor="comp-elem2">
                    <Textarea id="comp-elem2" value={elem2} onChange={e => setElem2(e.target.value)} placeholder="Ej: el paisaje de montaña nevada" />
                </FormGroup>
                <FormGroup label="Descripción de la Escena Final" htmlFor="comp-final">
                    <Textarea id="comp-final" value={finalScene} onChange={e => setFinalScene(e.target.value)} placeholder="Ej: una foto realista del coche conduciendo" />
                </FormGroup>
            </div>
            <ActionButton type="submit" isLoading={isLoading} disabled={images.length < 2}>Crear Composición</ActionButton>
        </form>
    );
};
