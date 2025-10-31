
import { UploadedFile } from '../types';

// Mock database
let mockFiles: UploadedFile[] = [
    {
        id: '1',
        name: 'Annual-Report-2023.pdf',
        type: 'application/pdf',
        size: 5242880, // 5 MB
        driveLink: 'https://docs.google.com/a/google.com/file/d/mock_pdf_id/view',
        qrCodeUrl: 'https://docs.google.com/a/google.com/file/d/mock_pdf_id/view',
        uploadDate: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: '2',
        name: 'Project-Presentation.pptx',
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        size: 12582912, // 12 MB
        driveLink: 'https://docs.google.com/a/google.com/file/d/mock_pptx_id/view',
        qrCodeUrl: 'https://docs.google.com/a/google.com/file/d/mock_pptx_id/view',
        uploadDate: new Date(Date.now() - 172800000).toISOString(),
    },
    {
        id: '3',
        name: 'Team-Photo-2024.jpg',
        type: 'image/jpeg',
        size: 2097152, // 2 MB
        driveLink: 'https://docs.google.com/a/google.com/file/d/mock_jpg_id/view',
        qrCodeUrl: 'https://docs.google.com/a/google.com/file/d/mock_jpg_id/view',
        uploadDate: new Date(Date.now() - 259200000).toISOString(),
    },
];

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));


export const uploadFile = async (file: File, onProgress: (progress: number) => void): Promise<UploadedFile> => {
    console.log(`Simulating upload for: ${file.name}`);
    
    // Simulate progress
    for (let progress = 0; progress <= 100; progress += 10) {
        await delay(100);
        onProgress(progress);
    }

    // Simulate API call result
    const newFile: UploadedFile = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type,
        size: file.size,
        driveLink: `https://docs.google.com/a/google.com/file/d/mock_${Date.now()}/view`,
        qrCodeUrl: `https://docs.google.com/a/google.com/file/d/mock_${Date.now()}/view`,
        uploadDate: new Date().toISOString(),
    };
    
    mockFiles = [newFile, ...mockFiles];
    console.log("File uploaded successfully (mock)", newFile);
    return newFile;
};

export const getFiles = async (): Promise<UploadedFile[]> => {
    console.log("Fetching files (mock)");
    await delay(1000);
    // Uncomment to simulate an error
    // if (Math.random() > 0.7) {
    //     throw new Error("Failed to fetch files from the server.");
    // }
    return [...mockFiles];
};

export const deleteFile = async (id: string): Promise<{ success: true }> => {
    console.log(`Deleting file with id: ${id} (mock)`);
    await delay(500);
    const initialLength = mockFiles.length;
    mockFiles = mockFiles.filter(f => f.id !== id);
    if (mockFiles.length === initialLength) {
        throw new Error("File not found.");
    }
    return { success: true };
};
