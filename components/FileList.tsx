
import React from 'react';
import FileItem from './FileItem';
import type { UploadedFile } from '../types';

interface FileListProps {
  files: UploadedFile[];
  onDelete: (id: string) => void;
}

const FileList: React.FC<FileListProps> = ({ files, onDelete }) => {
  if (files.length === 0) {
    return (
      <div className="text-center p-10 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg">
        <p className="text-slate-500 dark:text-slate-400">You haven't uploaded any files yet. Use the form above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {files.map(file => (
        <FileItem key={file.id} file={file} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default FileList;
