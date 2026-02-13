import React, { useState } from 'react';
import { User, FileText, AlertCircle, Calendar, Send, CheckCircle } from 'lucide-react';

const PatientForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        symptoms: '',
        priority: 'low',
        countryCode: '+91',
        contact: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Patient Registration:', formData);
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Validation Filters
        if (name === 'name') {
            // Only allow alphabets and spaces
            if (!/^[a-zA-Z\s]*$/.test(value)) return;
        }

        if (name === 'contact' || name === 'age') {
            // Only allow numbers
            if (!/^\d*$/.test(value)) return;
        }

        setFormData({ ...formData, [name]: value });
    };

    if (submitted) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-blue-100 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Registration Complete</h3>
                <p className="text-slate-600">Your details have been registered. A volunteer will contact you shortly.</p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-blue-600 font-medium hover:text-blue-700 underline"
                >
                    Register another patient
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <User className="w-6 h-6 mr-2 text-blue-600" />
                Patient Registration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                            placeholder="Jane Doe"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="number"
                                name="age"
                                required
                                value={formData.age}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                placeholder="30"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Priority Level</label>
                        <div className="relative">
                            <AlertCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none"
                            >
                                <option value="low">Low - General Checkup</option>
                                <option value="medium">Medium - Mild Symptoms</option>
                                <option value="high">High - Urgent Attention</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Symptoms / Description</label>
                    <div className="relative">
                        <FileText className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <textarea
                            name="symptoms"
                            required
                            rows="3"
                            value={formData.symptoms}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none"
                            placeholder="Describe your symptoms..."
                        ></textarea>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                    <div className="flex">
                        <select
                            name="countryCode"
                            value={formData.countryCode}
                            onChange={handleChange}
                            className="h-auto pl-3 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-l-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none border-r-0"
                        >
                            <option value="+91">+91 (IND)</option>
                            <option value="+1">+1 (USA)</option>
                            <option value="+44">+44 (UK)</option>
                            <option value="+61">+61 (AUS)</option>
                            <option value="+81">+81 (JPN)</option>
                        </select>
                        <input
                            type="tel"
                            name="contact"
                            required
                            value={formData.contact}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-r-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                            placeholder="000-0000"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-blue-500/30 transform hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                >
                    <span>Register Patient</span>
                    <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
};

export default PatientForm;
