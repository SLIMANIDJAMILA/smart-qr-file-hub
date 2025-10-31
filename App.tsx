
import React, { useState, useEffect, useCallback } from 'react';
import { UploadedFile } from './types';
import { getFiles as apiGetFiles, deleteFile as apiDeleteFile } from './services/api';
import FileUpload from './components/FileUpload';
import FileList from './components/FileList';
import Header from './components/Header';
import { ToastContainer, Toast } from './components/Toast';

const App: React.FC = () => {
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'error' }[]>([]);

    const addToast = (message: string, type: 'success' | 'error' = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, 5000);
    };

    const fetchFiles = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const fetchedFiles = await apiGetFiles();
            setFiles(fetchedFiles);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
            setError(errorMessage);
            addToast(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFiles();
    }, [fetchFiles]);

    const handleUploadSuccess = (newFile: UploadedFile) => {
        setFiles(prevFiles => [newFile, ...prevFiles]);
        addToast('File uploaded successfully!', 'success');
    };

    const handleDeleteFile = async (id: string) => {
        try {
            await apiDeleteFile(id);
            setFiles(prevFiles => prevFiles.filter(file => file.id !== id));
            addToast('File deleted successfully.', 'success');
        } catch (err) {
             const errorMessage = err instanceof Error ? err.message : 'Failed to delete file';
             addToast(errorMessage, 'error');
        }
    };
    
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="max-w-4xl mx-auto">
                    <FileUpload onUploadSuccess={handleUploadSuccess} onError={(msg) => addToast(msg, 'error')} />
                    
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-6">Your Uploaded Files</h2>
                        {isLoading ? (
                            <div className="text-center p-8">
                                <p>Loading files...</p>
                            </div>
                        ) : error ? (
                            <div className="text-center p-8 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
                                <p>Error: {error}</p>
                                <button onClick={fetchFiles} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                                    Try Again
                                </button>
                            </div>
                        ) : (
                            <FileList files={files} onDelete={handleDeleteFile} />
                        )}
                    </div>
                </div>
            </main>
            <ToastContainer>
                {toasts.map(toast => (
                    <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
                ))}
            </ToastContainer>
        </div>
    );
};

export default App;
