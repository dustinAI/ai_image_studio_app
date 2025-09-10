
import React, { ComponentType } from 'react';
import { AgentName } from '../types';
import { AGENT_METADATA } from '../constants';
import { PhotorealisticForm } from './agents/PhotorealisticForm';
import { IllustrationForm } from './agents/IllustrationForm';
import { ImageWithTextForm } from './agents/ImageWithTextForm';
import { ProductForm } from './agents/ProductForm';
import { MinimalistForm } from './agents/MinimalistForm';
import { ComicForm } from './agents/ComicForm';
import { AddRemoveForm } from './agents/AddRemoveForm';
import { StyleTransferForm } from './agents/StyleTransferForm';
import { AdvancedCompositionForm } from './agents/AdvancedCompositionForm';
import { HighFidelityForm } from './agents/HighFidelityForm';
import { InpaintingForm } from './agents/InpaintingForm';

interface AgentPanelProps {
    activeAgent: AgentName | null;
    onSubmit: (prompt: string, images?: string[]) => Promise<void>;
    onImageGenerated: (image: string | null, err?: string) => void;
    isLoading: boolean;
}

const agentComponentMap: Record<AgentName, ComponentType<any>> = {
    [AgentName.Photorealistic]: PhotorealisticForm,
    [AgentName.Illustration]: IllustrationForm,
    [AgentName.ImageWithText]: ImageWithTextForm,
    [AgentName.Product]: ProductForm,
    [AgentName.Minimalist]: MinimalistForm,
    [AgentName.Comic]: ComicForm,
    [AgentName.AddRemove]: AddRemoveForm,
    [AgentName.StyleTransfer]: StyleTransferForm,
    [AgentName.AdvancedComposition]: AdvancedCompositionForm,
    [AgentName.HighFidelity]: HighFidelityForm,
    [AgentName.Inpainting]: InpaintingForm,
};

export const AgentPanel: React.FC<AgentPanelProps> = ({ activeAgent, onSubmit, isLoading, onImageGenerated }) => {
    if (!activeAgent) {
        return <aside className="w-80 bg-white/80 backdrop-blur-sm border-l border-gray-200 shrink-0"></aside>;
    }
    
    const AgentComponent = agentComponentMap[activeAgent];
    const metadata = AGENT_METADATA[activeAgent];

    return (
        <aside className="w-80 bg-white/80 backdrop-blur-sm border-l border-gray-200 flex flex-col shrink-0">
             <div className="p-4 border-b border-gray-200">
                <h3 className="text-base font-semibold text-gray-800 flex items-center">
                   <i className={`${metadata.icon} text-lg mr-3 w-5 text-center text-blue-600`}></i>
                   {metadata.label}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{metadata.description}</p>
             </div>
             <div className="flex-grow overflow-y-auto p-4">
                <AgentComponent onSubmit={onSubmit} isLoading={isLoading} onImageGenerated={onImageGenerated} />
             </div>
        </aside>
    );
};
