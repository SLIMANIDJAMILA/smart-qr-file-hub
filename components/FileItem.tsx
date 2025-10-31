
import React, { useState, useRef } from 'react';
import type { UploadedFile } from '../types';
import { QRCodeSVG } from 'qrcode.react';

interface FileItemProps {
  file: UploadedFile;
  onDelete: (id: string) => void;
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const FileItem: React.FC<FileItemProps> = ({ file, onDelete }) => {
    const [isDeleting, setIsDeleting] = useState(false);
    const qrCodeRef = useRef<SVGSVGElement>(null);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(file.driveLink);
        // Consider adding a toast notification here for better UX
        alert('Link copied to clipboard!');
    };
    
    const handleDownloadQR = () => {
        if (!qrCodeRef.current) return;

        const svg = qrCodeRef.current;
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL("image/png");
            
            const downloadLink = document.createElement("a");
            downloadLink.download = `${file.name.split('.')[0]}-qrcode.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };
        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete "${file.name}"?`)) {
            setIsDeleting(true);
            onDelete(file.id);
        }
    };
    
    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-shrink-0 p-4 bg-slate-100 dark:bg-slate-700 rounded-lg hidden md:block">
               <QRCodeSVG 
                    value={file.qrCodeUrl} 
                    size={100} 
                    bgColor={"#ffffff"}
                    fgColor={"#000000"}
                    level={"L"}
                    includeMargin={false}
                    ref={qrCodeRef}
                />
            </div>

            <div className="flex-grow">
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 break-all">{file.name}</h3>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 space-x-3">
                    <span>{formatBytes(file.size)}</span>
                    <span>&bull;</span>
                    <span>{new Date(file.uploadDate).toLocaleDateString()}</span>
                </div>
                 <div className="mt-3 flex items-center space-x-2">
                    <input type="text" readOnly value={file.driveLink} className="w-full text-xs bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button onClick={handleCopyLink} title="Copy Link" className="p-2 rounded-md bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 transition">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    </button>
                </div>
            </div>
            
            <div className="w-full md:w-auto flex flex-row md:flex-col items-stretch md:items-end justify-start gap-2 mt-4 md:mt-0">
                 <button onClick={handleDownloadQR} className="flex-1 md:flex-none text-sm px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    QR Code
                </button>
                <button onClick={handleDelete} disabled={isDeleting} className="flex-1 md:flex-none text-sm px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition disabled:bg-red-300 flex items-center justify-center gap-2">
                   {isDeleting ? (
                       <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                   ) : (
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                   )}
                    Delete
                </button>
            </div>
        </div>
    );
};

export default FileItem;
