
import { AgentName, AgentCategory } from "./types";

interface AgentMetadata {
    label: string;
    description: string;
    icon: string;
    category: AgentCategory;
}

export const AGENT_METADATA: Record<AgentName, AgentMetadata> = {
    [AgentName.Photorealistic]: {
        label: 'Escena Fotorrealista',
        description: 'Construye un prompt de alta calidad para una foto.',
        icon: 'bx bxs-camera',
        category: AgentCategory.GENERATE
    },
    [AgentName.Illustration]: {
        label: 'Ilustración / Calcomanía',
        description: 'Crea arte estilizado como íconos o stickers.',
        icon: 'bx bxs-sticker',
        category: AgentCategory.GENERATE
    },
    [AgentName.ImageWithText]: {
        label: 'Imagen con Texto',
        description: 'Genera una imagen con texto integrado.',
        icon: 'bx bxs-text',
        category: AgentCategory.GENERATE
    },
    [AgentName.Product]: {
        label: 'Simulación de Producto',
        description: 'Crea tomas profesionales de productos.',
        icon: 'bx bxs-store',
        category: AgentCategory.GENERATE
    },
    [AgentName.Minimalist]: {
        label: 'Diseño Minimalista',
        description: 'Ideal para fondos de pantalla y webs.',
        icon: 'bx bxs-component',
        category: AgentCategory.GENERATE
    },
    [AgentName.Comic]: {
        label: 'Arte Secuencial / Cómic',
        description: 'Crea una historia viñeta por viñeta.',
        icon: 'bx bxs-ghost',
        category: AgentCategory.GENERATE
    },
    [AgentName.AddRemove]: {
        label: 'Añadir o Quitar',
        description: 'Añade, quita o modifica elementos de una imagen.',
        icon: 'bx bx-layer-plus',
        category: AgentCategory.EDIT
    },
    [AgentName.StyleTransfer]: {
        label: 'Transferencia de Estilo',
        description: 'Transforma una foto a un nuevo estilo artístico.',
        icon: 'bx bxs-palette',
        category: AgentCategory.EDIT
    },
    [AgentName.AdvancedComposition]: {
        label: 'Composición Avanzada',
        description: 'Combina elementos de múltiples imágenes.',
        icon: 'bx bxs-copy-alt',
        category: AgentCategory.EDIT
    },
    [AgentName.HighFidelity]: {
        label: 'Alta Fidelidad',
        description: 'Combina imágenes preservando detalles críticos.',
        icon: 'bx bxs-shield-alt-2',
        category: AgentCategory.EDIT
    },
    [AgentName.Inpainting]: {
        label: 'Retocar Área (Inpainting)',
        description: 'Reemplaza una parte de una imagen.',
        icon: 'bx bxs-magic-wand',
        category: AgentCategory.EDIT
    },
};
