
import React, { useState } from 'react';
import { FormGroup, Textarea, ActionButton } from '../ui/FormControls';
import { ImageUpload } from '../ui/ImageUpload';

interface HighFidelityFormProps {
    onSubmit: (prompt: string, images: string[]) => Promise<void>;
    isLoading: boolean;
}

export const HighFidelityForm: React.FC<HighFidelityFormProps> = ({ onSubmit, isLoading }) => {
    const [images, setImages] = useState<string[]>([]);
    const [elem1, setElem1] = useState('');
    const [elem2, setElem2] = useState('');
    const [preserve, setPreserve] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (images.length < 2) {
            alert("Por favor, sube al menos dos imágenes.");
            return;
        }
        if (!elem1 || !elem2 || !preserve) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        const prompt = `Using the provided images, place the ${elem2} onto the ${elem1}. It is critical that the features of the ${preserve} remain completely unchanged and preserved with high fidelity. The added element should integrate naturally.`;
        onSubmit(prompt, images);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             <div>
                 <p className="text-sm font-medium text-gray-700 mb-1.5">1. Sube las imágenes de origen.</p>
                 <ImageUpload onImagesUploaded={setImages} multiple={true} uploadButtonText="Añadir Imagen(es)" />
            </div>
             <div>
                <p className="text-sm font-medium text-gray-700 mb-1.5">2. Describe la composición con detalle.</p>
                <FormGroup label="Elemento a colocar (de Imagen 2)" htmlFor="hf-elem2">
                    <Textarea id="hf-elem2" value={elem2} onChange={e => setElem2(e.target.value)} placeholder="Ej: el logotipo de la marca" />
                </FormGroup>
                <FormGroup label="Lugar donde se colocará (en Imagen 1)" htmlFor="hf-elem1">
                    <Textarea id="hf-elem1" value={elem1} onChange={e => setElem1(e.target.value)} placeholder="Ej: la camiseta lisa de la persona" />
                </FormGroup>
                 <FormGroup label="Elemento a preservar sin cambios" htmlFor="hf-preserve">
                    <Textarea id="hf-preserve" value={preserve} onChange={e => setPreserve(e.target.value)} placeholder="Ej: el rostro y la expresión de la persona" />
                </FormGroup>
            </div>
             <p className="text-xs text-gray-500 bg-gray-100 p-2 rounded-md">Describe con mucho detalle las características que NO deben cambiar.</p>
            <ActionButton type="submit" isLoading={isLoading} disabled={images.length < 2}>Generar con Alta Fidelidad</ActionButton>
        </form>
    );
};
