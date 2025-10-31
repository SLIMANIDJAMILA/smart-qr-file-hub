
import React, { useState, useCallback } from 'react';
import { uploadFile } from '../services/api';
import type { UploadedFile } from '../types';

interface FileUploadProps {
  onUploadSuccess: (file: UploadedFile) => void;
  onError: (message: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUploadSuccess, onError }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
       if (file.size > 100 * 1024 * 1024) { // 100MB limit
          onError('File size cannot exceed 100MB.');
          return;
      }
      setSelectedFile(file);
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setIsDragging(false);
      if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
           const file = event.dataTransfer.files[0];
            if (file.size > 100 * 1024 * 1024) { // 100MB limit
              onError('File size cannot exceed 100MB.');
              return;
            }
           setSelectedFile(file);
           event.dataTransfer.clearData();
      }
  }, [onError]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setIsDragging(true);
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setIsDragging(false);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
        onError('Please select a file first.');
        return;
    };
    
    setIsUploading(true);
    setUploadProgress(0);

    try {
      const newFile = await uploadFile(selectedFile, (progress) => {
        setUploadProgress(progress);
      });
      onUploadSuccess(newFile);
      setSelectedFile(null); // Reset after successful upload
    } catch (err) {
       const errorMessage = err instanceof Error ? err.message : 'Upload failed. Please try again.';
       onError(errorMessage);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
      <h2 className="text-xl font-semibold mb-4 text-slate-700 dark:text-slate-200">Upload a New File</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Max file size: 100MB. Supported types: PDF, DOCX, PPTX, XLSX, JPG, PNG, etc.</p>
      
      <div 
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-300 ${isDragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-300 dark:border-slate-600 hover:border-blue-400'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} disabled={isUploading} />
        <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex flex-col items-center">
                <svg className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                <p className="text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">Click to upload</span> or drag and drop
                </p>
            </div>
        </label>
      </div>

      {selectedFile && !isUploading && (
        <div className="mt-4 text-center text-sm text-slate-600 dark:text-slate-300">
          Selected file: <span className="font-medium">{selectedFile.name}</span>
        </div>
      )}

      {isUploading && (
        <div className="mt-6">
          <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-slate-700 dark:text-slate-300">Uploading...</span>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{uploadProgress}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
            <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <button 
          onClick={handleUpload} 
          disabled={!selectedFile || isUploading}
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isUploading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
          ) : 'Upload & Generate QR'}
        </button>
      </div>
    </div>
  );
};

export default FileUpload;
