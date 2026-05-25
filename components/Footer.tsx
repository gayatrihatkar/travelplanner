import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black bg-opacity-30 text-white text-center p-4 mt-auto animate-fade-in">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} WanderWise. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;