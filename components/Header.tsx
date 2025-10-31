
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white dark:bg-slate-800/50 backdrop-blur-sm shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 dark:text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H5v10h10v-3a1 1 0 112 0v4a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm11 1a1 1 0 100 2h2v2a1 1 0 102 0V7h-2V5a1 1 0 10-2 0v1h-1zM5 8a1 1 0 011-1h4a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h2a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Smart QR File Hub</h1>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
