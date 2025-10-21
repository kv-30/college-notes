import { useState } from 'react';
import { motion } from 'framer-motion';

const PPTViewer = ({ fileUrl }) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <motion.div 
      className="bg-secondary rounded-lg p-4 shadow-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 rounded">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
              <p className="mt-4 text-text">Loading presentation...</p>
            </div>
          </div>
        )}
        
        <div className="overflow-hidden rounded-lg" style={{ height: '70vh' }}>
          <iframe
            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`}
            width="100%"
            height="100%"
            frameBorder="0"
            onLoad={handleIframeLoad}
            className="bg-gray-800"
            title="PPT Viewer"
            onContextMenu={(e) => e.preventDefault()} // Prevent right-click
          />
        </div>
        
        <div className="mt-4 text-center text-sm text-gray-400">
          <p>This presentation is view-only and cannot be downloaded.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PPTViewer;