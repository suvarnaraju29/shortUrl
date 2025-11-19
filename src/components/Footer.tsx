import React from 'react';

    const Footer = () => {
      return (
        <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-gray-600">
                 rights
              </div>
              <div className="text-sm text-gray-600">
               build by vicky <a rel='nofollow' target='_blank' href="https://github.com/suvarnaraju29" className="text-gray-700 hover:text-gray-900 underline">:)</a>
              </div> 
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;