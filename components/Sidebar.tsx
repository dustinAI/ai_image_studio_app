
import React from 'react';
import { AgentName, AgentCategory } from '../types';
import { AGENT_METADATA } from '../constants';

interface SidebarProps {
    activeAgent: AgentName | null;
    onAgentSelect: (agent: AgentName) => void;
}

const MenuButton: React.FC<{
    agent: AgentName;
    isActive: boolean;
    onClick: () => void;
}> = ({ agent, isActive, onClick }) => {
    const metadata = AGENT_METADATA[agent];
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
            }`}
        >
            <i className={`${metadata.icon} text-lg mr-3 w-5 text-center`}></i>
            <span>{metadata.label}</span>
        </button>
    );
};

export const Sidebar: React.FC<SidebarProps> = ({ activeAgent, onAgentSelect }) => {
    const renderAgents = (category: AgentCategory) => {
        return Object.values(AgentName)
            .filter(agent => AGENT_METADATA[agent].category === category)
            .map(agent => (
                <MenuButton
                    key={agent}
                    agent={agent}
                    isActive={activeAgent === agent}
                    onClick={() => onAgentSelect(agent)}
                />
            ));
    };

    return (
        <aside className="w-64 bg-white/80 backdrop-blur-sm border-r border-gray-200 p-4 flex flex-col space-y-2 shrink-0">
            <div className="flex items-center space-x-2 px-2 pb-4">
                <span className="text-2xl">🎨</span>
                <h1 className="text-xl font-bold text-gray-800">AI Studio</h1>
            </div>

            <div className="flex-grow overflow-y-auto pr-1">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 pt-4 pb-2">{AgentCategory.GENERATE}</h2>
                <div className="space-y-1">
                    {renderAgents(AgentCategory.GENERATE)}
                </div>
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 pt-6 pb-2">{AgentCategory.EDIT}</h2>
                 <div className="space-y-1">
                    {renderAgents(AgentCategory.EDIT)}
                </div>
            </div>
        </aside>
    );
};
