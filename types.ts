
export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number; // in bytes
  driveLink: string;
  qrCodeUrl: string; // This will be a data URL for the QR code
  uploadDate: string; // ISO string format
}
