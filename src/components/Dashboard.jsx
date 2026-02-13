import React from 'react';
import { UserPlus, Users, MessageSquareHeart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">
                    Welcome to <span className="text-brand-600">MediConnect</span>
                </h2>
                <p className="max-w-2xl mx-auto text-lg text-slate-600">
                    Select a service below to get started. Registration takes less than 2 minutes.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Volunteer Card */}
                <Link to="/volunteer" className="group">
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 hover:shadow-2xl hover:border-brand-200 transition-all transform hover:-translate-y-1 h-full flex flex-col">
                        <div className="w-14 h-14 bg-brand-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors">
                            <Users className="w-7 h-7 text-brand-600 group-hover:text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Volunteer Registration</h3>
                        <p className="text-slate-600 mb-6 flex-grow">
                            Join our network of medical professionals and support staff to help those in need.
                        </p>
                        <div className="flex items-center text-brand-600 font-bold group-hover:text-brand-700">
                            <span>Register Now</span>
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>
                </Link>

                {/* Patient Card */}
                <Link to="/patient" className="group">
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 hover:shadow-2xl hover:border-blue-200 transition-all transform hover:-translate-y-1 h-full flex flex-col">
                        <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                            <UserPlus className="w-7 h-7 text-blue-600 group-hover:text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Patient Registration</h3>
                        <p className="text-slate-600 mb-6 flex-grow">
                            Register yourself or a family member to receive medical assistance and support.
                        </p>
                        <div className="flex items-center text-blue-600 font-bold group-hover:text-blue-700">
                            <span>Get Support</span>
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>
                </Link>

                {/* AI Support Card */}
                <Link to="/ai-support" className="group">
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 hover:shadow-2xl hover:border-purple-200 transition-all transform hover:-translate-y-1 h-full flex flex-col">
                        <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                            <MessageSquareHeart className="w-7 h-7 text-purple-600 group-hover:text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">AI Health Assistant</h3>
                        <p className="text-slate-600 mb-6 flex-grow">
                            Chat with our AI assistant for preliminary medical advice and symptom checking.
                        </p>
                        <div className="flex items-center text-purple-600 font-bold group-hover:text-purple-700">
                            <span>Start Chat</span>
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
