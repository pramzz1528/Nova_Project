import { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';

const BrainContext = createContext();

export const BRAINS = {
    CHATGPT: { id: 'groq', name: 'GROQ', color: '#10a37f', description: 'Advanced logic and reasoning' },
    // GEMINI: { id: 'gemini', name: 'Gemini', color: '#1a73e8', description: 'Multimodal and fast' },
    // CLAUDE: { id: 'claude', name: 'Claude', color: '#d97757', description: 'Natural and creative' }
};

export const BrainProvider = ({ children }) => {
    const [activeBrain, setActiveBrain] = useState(() => {
        return storage.get('activeBrain', BRAINS.CHATGPT);
    });

    const [systemHealth, setSystemHealth] = useState(() => {
        return storage.getHealth();
    });

    useEffect(() => {
        storage.set('activeBrain', activeBrain);
    }, [activeBrain]);

    // Poll for health updates from background storage
    useEffect(() => {
        const interval = setInterval(() => {
            const currentHealth = storage.getHealth();
            if (JSON.stringify(currentHealth) !== JSON.stringify(systemHealth)) {
                setSystemHealth(currentHealth);
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [systemHealth]);

    const setBrain = (brainId) => {
        const brain = Object.values(BRAINS).find(b => b.id === brainId);
        if (brain) setActiveBrain(brain);
    };

    return (
        <BrainContext.Provider value={{ activeBrain, setActiveBrain, setBrain, brains: BRAINS, systemHealth }}>
            {children}
        </BrainContext.Provider>
    );
};

export const useBrain = () => {
    const context = useContext(BrainContext);
    if (!context) throw new Error('useBrain must be used within BrainProvider');
    return context;
};
