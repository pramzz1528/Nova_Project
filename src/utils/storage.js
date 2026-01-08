/**
 * Safe Storage Utility
 * Handles localStorage operations with error handling and type checking.
 */
export const storage = {
    get(key, defaultValue = null) {
        try {
            const saved = localStorage.getItem(key);
            if (!saved) return defaultValue;
            return JSON.parse(saved);
        } catch (error) {
            console.warn(`[Storage] Error reading ${key}:`, error);
            return defaultValue;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`[Storage] Error saving ${key}:`, error);
        }
    },

    remove(key) {
        localStorage.removeItem(key);
    },

    clear() {
        localStorage.clear();
    },

    // --- Helper Methods ---

    getKeys() {
        return this.get('nova_api_keys', { openai: '', gemini: '' });
    },

    setKeys(keys) {
        // Automatically clear breakers when keys are updated
        this.clearBreakers();
        this.set('nova_api_keys', keys);
    },

    getHealth() {
        return this.get('nova_system_health', { status: 'nominal', link: 'active' });
    },

    setHealth(health) {
        this.set('nova_system_health', health);
    },

    // --- Circuit Breaker Methods ---

    getBreakers() {
        return this.get('nova_circuit_breakers', { chatgpt: false, gemini: false });
    },

    setBreaker(provider, isBroken) {
        const breakers = this.getBreakers();
        breakers[provider] = isBroken;
        this.set('nova_circuit_breakers', breakers);
    },

    clearBreakers() {
        this.set('nova_circuit_breakers', { chatgpt: false, gemini: false });
    }
};
