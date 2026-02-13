import React, { useState } from 'react';
import { Heart, Activity, Phone, UserPlus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();
    const [showEmergency, setShowEmergency] = useState(false);

    const isActive = (path) => {
        return location.pathname === path ? "text-brand-600 font-bold" : "text-gray-600 hover:text-brand-600 font-medium";
    };

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="bg-brand-500 p-2 rounded-lg text-white group-hover:bg-brand-600 transition-colors">
                                <Heart className="h-6 w-6" fill="currentColor" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
                                MediConnect
                            </span>
                        </Link>

                        <nav className="hidden md:flex space-x-8">
                            <Link to="/" className={`${isActive('/')} transition-colors`}>Home</Link>
                            <Link to="/volunteer" className={`${isActive('/volunteer')} transition-colors`}>Volunteers</Link>
                            <Link to="/patient" className={`${isActive('/patient')} transition-colors`}>Patients</Link>
                            <Link to="/ai-support" className={`${isActive('/ai-support')} transition-colors`}>AI Support</Link>
                        </nav>

                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setShowEmergency(true)}
                                className="hidden sm:flex items-center space-x-1 text-red-600 hover:text-red-700 font-bold animate-pulse"
                            >
                                <Phone className="h-4 w-4" />
                                <span>Emergency</span>
                            </button>
                            <Link to="/volunteer" className="bg-brand-600 text-white px-4 py-2 rounded-full font-medium hover:bg-brand-700 transition-all transform hover:scale-105 shadow-lg shadow-brand-500/30 flex items-center space-x-2">
                                <UserPlus className="h-4 w-4" />
                                <span>Join Us</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Emergency Modal */}
            {showEmergency && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center border-2 border-red-100 animate-bounce-in">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Phone className="w-8 h-8 text-red-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Emergency Helpline</h3>
                        <p className="text-slate-600 mb-6">
                            For immediate medical assistance, please call:
                        </p>
                        <a href="tel:112" className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl text-2xl shadow-lg shadow-red-500/30 mb-4 transition-transform hover:scale-[1.02]">
                            112
                        </a>
                        <p className="text-xs text-slate-400 mb-6">
                            Available 24/7 for critical emergencies.
                        </p>
                        <button
                            onClick={() => setShowEmergency(false)}
                            className="text-slate-500 hover:text-slate-800 font-medium"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
