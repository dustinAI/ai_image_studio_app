
import React from 'react';

interface FormGroupProps {
    label: string;
    children: React.ReactNode;
    htmlFor?: string;
}

export const FormGroup: React.FC<FormGroupProps> = ({ label, children, htmlFor }) => (
    <div className="mb-4">
        <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
        {children}
    </div>
);

const baseInputStyles = "w-full px-3 py-2 text-gray-800 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export const Input: React.FC<InputProps> = (props) => (
    <input {...props} className={`${baseInputStyles} ${props.className}`} />
);

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
export const Textarea: React.FC<TextareaProps> = (props) => (
    <textarea {...props} className={`${baseInputStyles} ${props.className}`} rows={props.rows || 3} />
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}
export const Select: React.FC<SelectProps> = (props) => (
     <select {...props} className={`${baseInputStyles} ${props.className}`}>
        {props.children}
     </select>
);

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}
export const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
    <div className="flex items-center">
        <input {...props} type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
        <label htmlFor={props.id} className="ml-2 block text-sm text-gray-900">{label}</label>
    </div>
);

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
}
export const ActionButton: React.FC<ActionButtonProps> = ({ isLoading, children, ...props }) => (
    <button 
        {...props}
        disabled={isLoading || props.disabled}
        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
    >
        {isLoading ? 'Generando...' : children}
    </button>
);
