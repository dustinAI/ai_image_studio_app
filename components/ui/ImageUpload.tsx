import React, { useRef, useState, useEffect } from 'react';

interface ImageUploadProps {
    onImagesUploaded: (base64Images: string[]) => void;
    multiple?: boolean;
    uploadButtonText?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImagesUploaded, multiple = false, uploadButtonText = "Seleccionar Imagen" }) => {
    const [thumbnails, setThumbnails] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setThumbnails([]);
    }, [uploadButtonText]);


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files) return;

        const fileArray = Array.from(files);
        // FIX: Explicitly type the 'file' parameter to prevent a TypeScript inference issue.
        const base64Promises = fileArray.map((file: File) => {
            return new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result as string);
                reader.onerror = error => reject(error);
            });
        });

        Promise.all(base64Promises).then(base64Images => {
            setThumbnails(base64Images);
            onImagesUploaded(base64Images);
        }).catch(error => console.error("Error reading files:", error));
    };

    return (
        <div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                multiple={multiple}
                className="hidden"
            />
            <button
                onClick={() => fileInputRef.current?.click()}
                type="button"
                className="w-full text-center py-2 px-4 border border-dashed border-gray-400 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                {thumbnails.length > 0 ? "Cambiar Imagen(es)" : uploadButtonText}
            </button>
            {thumbnails.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                    {thumbnails.map((thumb, index) => (
                        <img
                            key={index}
                            src={thumb}
                            alt={`preview ${index}`}
                            className="w-full h-20 object-cover rounded-md"
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
