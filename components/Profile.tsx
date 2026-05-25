import React from 'react';
import type { User } from '../types';

interface ProfileProps {
  user: User;
  onNavigateHome: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onNavigateHome }) => {
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="bg-black bg-opacity-50 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12 text-white">
        <div className="text-center">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-4">
                {user.name.charAt(0)}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">{user.name}</h2>
            <p className="text-accent text-lg">{user.email}</p>
            {user.isAdmin && (
                <div className="mt-2 inline-block bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                    Administrator
                </div>
            )}
        </div>

        <div className="border-t border-gray-700 my-8"></div>
        
        <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-white bg-opacity-10 rounded-lg">
                <span className="font-semibold">Full Name</span>
                <span>{user.name}</span>
            </div>
             <div className="flex justify-between items-center p-4 bg-white bg-opacity-10 rounded-lg">
                <span className="font-semibold">Email Address</span>
                <span>{user.email}</span>
            </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
             <button
                className="w-full bg-gray-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-gray-600 transition-colors duration-300 flex items-center justify-center cursor-not-allowed"
                disabled
             >
                <i className="fa-solid fa-pencil mr-3"></i>
                Edit Profile
            </button>
             <button 
                onClick={onNavigateHome}
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-secondary transition-colors duration-300 flex items-center justify-center"
             >
                <i className="fa-solid fa-home mr-3"></i>
                Back to Home
            </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
