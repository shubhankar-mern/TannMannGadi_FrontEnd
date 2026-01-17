import React from 'react';

const Footers = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-screen-xl px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          

        
          <div className="w-full max-w-xs h-px bg-gray-100 mb-8"></div>

        
          <div className="text-center">
            <p className="text-sm text-gray-500 flex items-center justify-center gap-1">
              Made with 
              <span className="text-red-500 animate-pulse">❤️</span> 
              by <span className="font-semibold text-gray-900 hover:underline cursor-pointer">Shubhankar</span>
            </p>
            <p className="mt-2 text-xs text-gray-400">
              © {currentYear} Tann Mann Gadi Inc. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footers;