import axios from 'axios';

const API_URL = '/api/tasks';

// Configure axios to use the token from localStorage implicitly via interceptor or manually here if AuthContext sets default headers.
// AuthContext.jsx sets axios.defaults.headers.common['Authorization'], so we can just use axios directly.

export const taskService = {
    getAll: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },

    create: async (taskData) => {
        const payload = {
            title: taskData.title,
            description: taskData.description || '',
            priority: taskData.priority,
            dueDate: taskData.date // Map frontend 'date' to backend 'dueDate'
        };
        const response = await axios.post(API_URL, payload);
        return response.data;
    },

    update: async (id, taskData) => {
        // Handle partial updates
        const payload = {};
        if (taskData.title) payload.title = taskData.title;
        if (taskData.status) {
            // Map frontend statuses to backend enums if different
            // Frontend: todo, in-progress, done
            // Backend: Pending, In Progress, Completed
            const statusMap = {
                'todo': 'Pending',
                'in-progress': 'In Progress',
                'done': 'Completed'
            };
            // Or if the backend accepts the frontend values, great.
            // Looking at Task.js: enum: ['Pending', 'In Progress', 'Completed']
            // Frontend uses: 'todo', 'in-progress', 'done'
            // We need to map them.
            payload.status = statusMap[taskData.status] || taskData.status;
        }
        if (taskData.priority) payload.priority = taskData.priority; // Case sensitivity? Backend: Low, Medium, High (Title case)

        // Simple helper for Title Case
        const toTitleCase = (str) => str.charAt(0).toUpperCase() + str.slice(1);
        if (payload.priority) payload.priority = toTitleCase(payload.priority);

        const response = await axios.put(`${API_URL}/${id}`, payload);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    }
};
