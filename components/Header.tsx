import React, { useState, useRef, useEffect } from 'react';
import type { View } from '../App';
import type { User } from '../types';

interface HeaderProps {
  activeView: View;
  onNavigate: (view: View) => void;
  user: User | null;
  onLogout: () => void;
}

const NavLink: React.FC<{
    view: View;
    activeView: View;
    onNavigate: (view: View) => void;
    children: React.ReactNode;
}> = ({ view, activeView, onNavigate, children }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => onNavigate(view)}
      className={`relative text-white font-semibold py-2 px-3 sm:px-4 rounded-md transition-colors duration-300 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50
      ${isActive ? 'text-accent' : ''}`}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-0.5 bg-accent rounded-full"></span>
      )}
    </button>
  );
};

const UserMenu: React.FC<{ user: User; onLogout: () => void; onNavigate: (view: View) => void }> = ({ user, onLogout, onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleNavigate = (view: View) => {
        onNavigate(view);
        setIsOpen(false);
    }
    
    const handleLogout = () => {
        onLogout();
        setIsOpen(false);
    }

    return (
        <div className="relative ml-6" ref={menuRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2 bg-black bg-opacity-30 p-2 rounded-full hover:bg-opacity-50 transition-colors">
                <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center font-bold text-white">{user.name.charAt(0)}</span>
                <span className="text-white font-semibold hidden md:inline">{user.name.split(' ')[0]}</span>
                <i className={`fa-solid fa-chevron-down text-white text-xs transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-dark bg-opacity-90 backdrop-blur-lg rounded-md shadow-lg py-1 z-50 animate-fade-in">
                    <button onClick={() => handleNavigate('profile')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-secondary hover:text-white transition-colors flex items-center gap-3">
                        <i className="fa-solid fa-user-circle"></i> Profile
                    </button>
                    {user.isAdmin && (
                         <button onClick={() => handleNavigate('admin')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-secondary hover:text-white transition-colors flex items-center gap-3">
                            <i className="fa-solid fa-shield-halved"></i> Admin Dashboard
                        </button>
                    )}
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-secondary hover:text-white transition-colors flex items-center gap-3">
                        <i className="fa-solid fa-right-from-bracket"></i> Logout
                    </button>
                </div>
            )}
        </div>
    );
};

const Header: React.FC<HeaderProps> = ({ activeView, onNavigate, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems: { view: View; label: string }[] = [
    { view: 'home', label: 'Home' },
    { view: 'destinations', label: 'Destinations' },
    { view: 'planner', label: 'Plan a Trip' },
    { view: 'my-trips', label: 'My Trips' },
    { view: 'feedback', label: 'Feedback' },
  ];

  return (
    <header className="bg-black bg-opacity-30 backdrop-blur-sm sticky top-0 z-50 animate-fade-in">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="text-white text-2xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-plane-departure text-secondary"></i>
              <span>WanderWise</span>
            </a>
          </div>
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map(item => (
                <NavLink key={item.view} view={item.view} activeView={activeView} onNavigate={onNavigate}>
                  {item.label}
                </NavLink>
              ))}
            </div>
             {user && <UserMenu user={user} onLogout={onLogout} onNavigate={onNavigate} />}
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-gray-800 bg-opacity-50 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map(item => (
              <button
                key={item.view}
                onClick={() => { onNavigate(item.view); setIsMenuOpen(false); }}
                className={`w-full text-left text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${activeView === item.view ? 'bg-secondary' : 'hover:bg-gray-700 hover:bg-opacity-50'}`}
              >
                {item.label}
              </button>
            ))}
            {user && (
                 <>
                    <button onClick={() => { onNavigate('profile'); setIsMenuOpen(false); }} className="w-full text-left text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700 hover:bg-opacity-50">
                        Profile
                    </button>
                    {user.isAdmin && (
                        <button onClick={() => { onNavigate('admin'); setIsMenuOpen(false); }} className="w-full text-left text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700 hover:bg-opacity-50">
                            Admin Dashboard
                        </button>
                    )}
                    <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="w-full text-left text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700 hover:bg-opacity-50">
                        Logout
                    </button>
                 </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
