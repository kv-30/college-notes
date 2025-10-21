import React from 'react';
import { useDocuments } from '../context/DocumentContext';

const DocumentList = () => {
    const { documents, loading, error } = useDocuments();

    if (loading) return <div>Loading documents...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {documents.map((doc) => (
                <div key={doc._id} className="border rounded-lg p-4 shadow-sm">
                    <h3 className="text-lg font-semibold">{doc.title}</h3>
                    <p className="text-gray-600">{doc.description}</p>
                    <div className="mt-2">
                        <span className="text-sm text-gray-500">Subject: {doc.subject}</span>
                        <span className="mx-2">•</span>
                        <span className="text-sm text-gray-500">Semester: {doc.semester}</span>
                    </div>
                    <div className="mt-2">
                        <span className="text-sm text-gray-500">Uploaded by: {doc.uploadedBy}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {doc.tags.map((tag, index) => (
                            <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                        <a
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-700"
                        >
                            Download
                        </a>
                        <span className="text-sm text-gray-500">
                            {new Date(doc.uploadDate).toLocaleDateString()}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DocumentList; 