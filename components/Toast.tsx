
import React from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const toastStyles = {
    success: {
        bg: 'bg-green-100 dark:bg-green-900/50',
        border: 'border-green-400 dark:border-green-600',
        text: 'text-green-800 dark:text-green-200',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    error: {
        bg: 'bg-red-100 dark:bg-red-900/50',
        border: 'border-red-400 dark:border-red-600',
        text: 'text-red-800 dark:text-red-200',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
    const styles = toastStyles[type];

    return (
        <div className={`flex items-center w-full max-w-xs p-4 space-x-4 rounded-lg shadow-lg border ${styles.bg} ${styles.border} ${styles.text}`} role="alert">
            <div className="flex-shrink-0">{styles.icon}</div>
            <div className="text-sm font-normal flex-grow">{message}</div>
            <button type="button" onClick={onClose} className="-mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700" aria-label="Close">
                <span className="sr-only">Close</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </button>
        </div>
    );
};

export const ToastContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="fixed top-5 right-5 z-50 space-y-4">
        {children}
    </div>
  );
};
