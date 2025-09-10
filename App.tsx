
import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { AgentPanel } from './components/AgentPanel';
import { AgentName } from './types';
import { generateImage, editImage } from './services/geminiService';

const App: React.FC = () => {
    const [activeAgent, setActiveAgent] = useState<AgentName | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleAgentSelect = (agent: AgentName) => {
        setActiveAgent(agent);
        setResultImage(null);
        setError(null);
    };

    const handleImageGenerated = (image: string | null, err?: string) => {
        setResultImage(image);
        setError(err || null);
        setIsLoading(false);
    }
    
    const handleSubmit = useCallback(async (prompt: string, images: string[] = []) => {
        setIsLoading(true);
        setResultImage(null);
        setError(null);
        try {
            let newImage: string | null = null;
            if (images.length > 0) {
                newImage = await editImage(prompt, images);
            } else {
                newImage = await generateImage(prompt);
            }
            handleImageGenerated(newImage);
        } catch (e: any) {
            console.error("API Call failed:", e);
            handleImageGenerated(null, e.message || 'An unknown error occurred.');
        }
    }, []);

    return (
        <div className="bg-gray-100 text-gray-800 h-screen w-screen flex overflow-hidden">
            <Sidebar activeAgent={activeAgent} onAgentSelect={handleAgentSelect} />
            <main className="flex-1 flex items-center justify-center p-4 lg:p-6">
                 <Canvas 
                    isLoading={isLoading} 
                    resultImage={resultImage} 
                    error={error}
                    isAgentSelected={!!activeAgent}
                 />
            </main>
            <AgentPanel 
                activeAgent={activeAgent} 
                onSubmit={handleSubmit} 
                isLoading={isLoading} 
                onImageGenerated={handleImageGenerated}
            />
        </div>
    );
};

export default App;
