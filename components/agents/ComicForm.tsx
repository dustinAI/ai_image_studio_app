
import React, { useState, useCallback } from 'react';
import { FormGroup, Input, Textarea, ActionButton } from '../ui/FormControls';
import { editImage, generateImage } from '../../services/geminiService';

interface ComicFormProps {
    onImageGenerated: (image: string | null, err?: string) => void;
}

export const ComicForm: React.FC<ComicFormProps> = ({ onImageGenerated }) => {
    // State for the entire comic creation process
    const [isLoading, setIsLoading] = useState(false);
    const [panelGallery, setPanelGallery] = useState<string[]>([]);
    const [lockedStyle, setLockedStyle] = useState('');
    const [lockedCharacter, setLockedCharacter] = useState('');
    const [lockedSetting, setLockedSetting] = useState('');
    
    // State for the initial panel form
    const [initialStyle, setInitialStyle] = useState('');
    const [initialCharacter, setInitialCharacter] = useState('');
    const [initialSetting, setInitialSetting] = useState('');
    const [initialAction, setInitialAction] = useState('');

    // State for subsequent panel edits
    const [editMask, setEditMask] = useState('');
    const [editChange, setEditChange] = useState('');
    const [editDialogue, setEditDialogue] = useState('');

    const handleRestart = () => {
        if (confirm('¿Estás seguro de que quieres reiniciar la historia? Se perderán todas las viñetas.')) {
            setPanelGallery([]);
            setLockedStyle('');
            setLockedCharacter('');
            setLockedSetting('');
            onImageGenerated(null);
        }
    };

    const handleFirstPanelSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!initialStyle || !initialCharacter || !initialSetting || !initialAction) {
            alert('Debes completar todos los campos.');
            return;
        }
        setIsLoading(true);
        const prompt = `Crea un panel de cómic en formato viñeta rectangular. Estilo: '${initialStyle}'. Personaje: '${initialCharacter}'. Escenario: '${initialSetting}'. Acción: El personaje está ${initialAction}. Formato: viñeta de cómic con bordes definidos.`;
        
        try {
            const newImage = await generateImage(prompt);
            setPanelGallery([newImage]);
            setLockedStyle(initialStyle);
            setLockedCharacter(initialCharacter);
            setLockedSetting(initialSetting);
            onImageGenerated(newImage);
        } catch (err: any) {
            onImageGenerated(null, err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleNextPanelSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editMask || !editChange) {
            alert('Debes describir el elemento a modificar y el cambio.');
            return;
        }
        const previousPanel = panelGallery[panelGallery.length - 1];
        if (!previousPanel) {
            alert('Error: No se encontró la viñeta de referencia.');
            return;
        }
        setIsLoading(true);

        const prompt = `Basándote EXACTAMENTE en la imagen de referencia proporcionada, modifica ÚNICAMENTE el elemento '${editMask}' para que ahora '${editChange}'.
REGLAS CRÍTICAS:
- Mantén TODO lo demás EXACTAMENTE igual (colores, estilo, composición, iluminación)
- Conserva el estilo de arte '${lockedStyle}' IDÉNTICO
- Mantén el mismo formato de viñeta de cómic
- NO cambies nada excepto el elemento específico mencionado
${editDialogue ? `- Añade un globo de diálogo con el texto: "${editDialogue}"` : ''}
Es una viñeta secuencial, por lo que la continuidad visual es FUNDAMENTAL.`;

        try {
            const newImage = await editImage(prompt, [previousPanel]);
            setPanelGallery(prev => [...prev, newImage]);
            onImageGenerated(newImage);
            setEditMask('');
            setEditChange('');
            setEditDialogue('');
        } catch (err: any) {
            onImageGenerated(panelGallery[panelGallery.length - 1], err.message);
        } finally {
            setIsLoading(false);
        }
    };


    if (panelGallery.length === 0) {
        // VISTA 1: CONFIGURACIÓN INICIAL
        return (
            <form onSubmit={handleFirstPanelSubmit}>
                <p className="text-sm font-semibold text-gray-600 mb-4">Paso 1: Crea la "Hoja de Referencia" para tu primera viñeta.</p>
                <FormGroup label="Estilo General del Cómic" htmlFor="comic-style">
                    <Input id="comic-style" value={initialStyle} onChange={e => setInitialStyle(e.target.value)} placeholder="Ej: Estilo de cómic noir, anime de los 90" />
                </FormGroup>
                <FormGroup label="Personaje Principal" htmlFor="comic-character-desc">
                    <Textarea id="comic-character-desc" value={initialCharacter} onChange={e => setInitialCharacter(e.target.value)} placeholder="Ej: Un vigilante llamado Nocturne" />
                </FormGroup>
                <FormGroup label="Escenario Principal" htmlFor="comic-setting-desc">
                    <Textarea id="comic-setting-desc" value={initialSetting} onChange={e => setInitialSetting(e.target.value)} placeholder="Ej: Un callejón en una ciudad gótica" />
                </FormGroup>
                <FormGroup label="Acción de la Primera Viñeta" htmlFor="comic-action">
                    <Textarea id="comic-action" value={initialAction} onChange={e => setInitialAction(e.target.value)} placeholder="Ej: Aterrizando en el suelo, agachado." />
                </FormGroup>
                <ActionButton type="submit" isLoading={isLoading}>Generar Primera Viñeta</ActionButton>
            </form>
        );
    }

    // VISTA 2: EDICIÓN CONVERSACIONAL
    return (
        <form onSubmit={handleNextPanelSubmit}>
            <div className="bg-gray-100 p-3 rounded-lg mb-4 text-xs text-gray-700 space-y-1">
                <p><strong>Estilo Fijo:</strong> {lockedStyle}</p>
                <p><strong>Viñetas creadas:</strong> {panelGallery.length}</p>
            </div>
            <p className="text-sm font-semibold text-gray-600 mb-4">Paso 2: Describe qué elemento cambia y cómo.</p>
             <FormGroup label="Elemento a Modificar" htmlFor="comic-mask">
                <Input id="comic-mask" value={editMask} onChange={e => setEditMask(e.target.value)} placeholder="Ej: el superhéroe, el sol, el fondo..." />
            </FormGroup>
            <FormGroup label="Descripción del Cambio" htmlFor="comic-change">
                <Textarea id="comic-change" value={editChange} onChange={e => setEditChange(e.target.value)} placeholder="Ej: ahora está saltando a la izquierda" />
            </FormGroup>
            <FormGroup label="Nuevo Diálogo (Opcional)" htmlFor="comic-dialogue">
                <Input id="comic-dialogue" value={editDialogue} onChange={e => setEditDialogue(e.target.value)} placeholder="Ej: '¡No escaparás!'" />
            </FormGroup>
            <div className="space-y-2">
                <ActionButton type="submit" isLoading={isLoading}>Generar Siguiente Viñeta</ActionButton>
                <button type="button" onClick={handleRestart} className="w-full text-center py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                    Reiniciar Historia
                </button>
            </div>
             <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Viñetas Creadas ({panelGallery.length}):</h4>
                <div className="flex flex-wrap gap-2 p-2 bg-gray-100 rounded-lg">
                    {panelGallery.map((src, index) => (
                        <img key={index} src={src} alt={`Panel ${index + 1}`} className="w-16 h-16 object-cover rounded-md border-2 border-gray-300" />
                    ))}
                </div>
            </div>
        </form>
    );
};
