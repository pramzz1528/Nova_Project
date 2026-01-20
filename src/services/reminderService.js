import axios from 'axios';

const API_URL = '/api/reminders';

export const reminderService = {
    getAll: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },

    create: async (reminderData) => {
        const payload = {
            title: reminderData.text, // Map frontend 'text' to backend 'title'
            time: reminderData.time,  // Need to handle Date format potentially
            repeat: 'None', // Default for now
            category: reminderData.category
        };
        const response = await axios.post(API_URL, payload);
        return response.data;
    },

    update: async (id, reminderData) => {
        const payload = {};
        if (reminderData.text) payload.title = reminderData.text;
        if (reminderData.completed !== undefined) payload.isCompleted = reminderData.completed;

        const response = await axios.put(`${API_URL}/${id}`, payload);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    }
};
