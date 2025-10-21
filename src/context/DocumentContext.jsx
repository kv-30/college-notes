import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';

const DocumentContext = createContext();

export const useDocuments = () => {
    const context = useContext(DocumentContext);
    if (!context) {
        throw new Error('useDocuments must be used within a DocumentProvider');
    }
    return context;
};

export const DocumentProvider = ({ children }) => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load all documents
    const loadDocuments = async () => {
        try {
            setLoading(true);
            const data = await api.getAllDocuments();
            setDocuments(data);
            setError(null);
        } catch (err) {
            setError('Failed to load documents');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Search documents
    const searchDocuments = async (query, subject, semester) => {
        try {
            setLoading(true);
            const data = await api.searchDocuments(query, subject, semester);
            setDocuments(data);
            setError(null);
        } catch (err) {
            setError('Failed to search documents');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Upload document
    const uploadDocument = async (formData) => {
        try {
            setLoading(true);
            const newDocument = await api.uploadDocument(formData);
            setDocuments(prev => [newDocument, ...prev]);
            setError(null);
            return newDocument;
        } catch (err) {
            setError('Failed to upload document');
            console.error(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Delete document
    const deleteDocument = async (id) => {
        try {
            setLoading(true);
            await api.deleteDocument(id);
            setDocuments(prev => prev.filter(doc => doc._id !== id));
            setError(null);
        } catch (err) {
            setError('Failed to delete document');
            console.error(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Load documents on mount
    useEffect(() => {
        loadDocuments();
    }, []);

    const value = {
        documents,
        loading,
        error,
        loadDocuments,
        searchDocuments,
        uploadDocument,
        deleteDocument
    };

    return (
        <DocumentContext.Provider value={value}>
            {children}
        </DocumentContext.Provider>
    );
}; 