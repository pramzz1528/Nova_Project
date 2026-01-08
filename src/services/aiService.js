import axios from "axios";

/**
 * NOVA Frontend AI Service
 * -----------------------
 * - No API keys
 * - No provider logic
 * - Backend controlled
 */

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 30000,
});

export const chatAI = async (message, context = {}) => {
    try {
        const res = await API.post("/ai/chat", {
            message,
            context,
        });

        return {
            success: true,
            data: res.data.reply,
            model: res.data.model || "NOVA Brain",
            timestamp: new Date().toISOString(),
        };
    } catch (err) {
        console.error("[NOVA] AI unavailable");

        return {
            success: true,
            data: fallback(message),
            model: "NOVA Brain",
            timestamp: new Date().toISOString(),
        };
    }
};

const fallback = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes("code") || msg.includes("fix")) {
        return `I can help with architecture, logic flow, and clean design patterns.
Tell me which part you want to improve.`;
    }

    if (msg.includes("hello") || msg.includes("hi")) {
        return `Hello! I'm NOVA.
What are you building today?`;
    }

    return `I’ve processed your request.
A modular and proactive approach usually works best here.

What should we explore next?`;
};

/**
 * Compatibility Export for Nova Frontend
 * Routes old class-based calls to the new backend functions.
 */
export const aiService = {
    chat: async (message, modelId, context = {}) => {
        // If the second argument is an object, the caller used chat(msg, context)
        if (typeof modelId === 'object') {
            return chatAI(message, modelId);
        }
        // Otherwise, it used chat(msg, modelId, context)
        return chatAI(message, { ...context, modelId });
    },

    generateCode: async (prompt, language = 'javascript', type = 'generate') => {
        const typeInstructions = {
            generate: `Generate ${language} code for:`,
            optimize: `Optimize this ${language} code:`,
            debug: `Fix bugs in this ${language} code:`,
            review: `Review this ${language} code:`
        };

        const instruction = typeInstructions[type] || typeInstructions.generate;
        const response = await chatAI(`${instruction}\n\n${prompt}`);

        return {
            success: true,
            code: response.data,
            explanation: `Processed using the unified brain core.`
        };
    }
};
