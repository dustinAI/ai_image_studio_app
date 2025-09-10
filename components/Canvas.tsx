
import React from 'react';
import { Loader } from './ui/Loader';

interface CanvasProps {
    isLoading: boolean;
    resultImage: string | null;
    error: string | null;
    isAgentSelected: boolean;
}

export const Canvas: React.FC<CanvasProps> = ({ isLoading, resultImage, error, isAgentSelected }) => {
    const handleSave = () => {
        if (!resultImage) return;
        const link = document.createElement('a');
        link.href = resultImage;
        link.download = `ai-studio-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const WelcomeMessage: React.FC = () => (
        <div className="text-center text-gray-500 flex flex-col items-center">
            <span className="text-6xl mb-4">🖼️</span>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Bienvenido a AI Image Studio</h2>
            <p>Selecciona una herramienta del menú de la izquierda para comenzar.</p>
        </div>
    );

    return (
        <div className="w-full h-full bg-white rounded-2xl shadow-lg flex items-center justify-center relative overflow-hidden p-4">
            {isLoading && <Loader />}
            
            {!isLoading && error && (
                 <div className="text-center text-red-500 flex flex-col items-center max-w-md">
                    <i className='bx bxs-error-circle text-5xl mb-3'></i>
                    <h3 className="font-semibold mb-2">Generation Failed</h3>
                    <p className="text-sm">{error}</p>
                </div>
            )}

            {!isLoading && !error && resultImage && (
                <>
                    <img 
                        src={resultImage} 
                        alt="Generated result" 
                        className="max-w-full max-h-full object-contain"
                    />
                    <button 
                        onClick={handleSave}
                        className="absolute bottom-6 right-6 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-all flex items-center space-x-2"
                    >
                        <i className='bx bxs-download'></i>
                        <span>Guardar</span>
                    </button>
                </>
            )}
            
            {!isLoading && !error && !resultImage && (
                isAgentSelected 
                ? <div className="text-center text-gray-500">
                    <p>Completa los campos en el panel derecho y haz clic en generar.</p>
                  </div>
                : <WelcomeMessage />
            )}
        </div>
    );
};
