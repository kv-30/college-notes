const API_URL = 'http://localhost:5000/api';

export const api = {
    // Get all documents
    getAllDocuments: async () => {
        const response = await fetch(`${API_URL}/documents`);
        return response.json();
    },

    // Search documents
    searchDocuments: async (query, subject, semester) => {
        const params = new URLSearchParams();
        if (query) params.append('query', query);
        if (subject) params.append('subject', subject);
        if (semester) params.append('semester', semester);
        
        const response = await fetch(`${API_URL}/documents/search?${params}`);
        return response.json();
    },

    // Get document by ID
    getDocumentById: async (id) => {
        const response = await fetch(`${API_URL}/documents/${id}`);
        return response.json();
    },

    // Upload new document
    uploadDocument: async (formData) => {
        const response = await fetch(`${API_URL}/documents`, {
            method: 'POST',
            body: formData, // formData should contain file and other document details
        });
        return response.json();
    },

    // Update document
    updateDocument: async (id, formData) => {
        const response = await fetch(`${API_URL}/documents/${id}`, {
            method: 'PUT',
            body: formData,
        });
        return response.json();
    },

    // Delete document
    deleteDocument: async (id) => {
        const response = await fetch(`${API_URL}/documents/${id}`, {
            method: 'DELETE',
        });
        return response.json();
    }
}; 