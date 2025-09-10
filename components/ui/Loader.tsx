
import React from 'react';

export const Loader: React.FC = () => (
    <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
);
