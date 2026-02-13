import React, { useState } from 'react';
import { User, Mail, Phone, Stethoscope, Clock, Send, CheckCircle } from 'lucide-react';

const VolunteerForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        countryCode: '+91',
        phone: '',
        role: 'general',
        availability: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulation of API call
        console.log('Form Submitted:', formData);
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

        if (name === 'phone') {
            // Only allow numbers
            if (!/^\d*$/.test(value)) return;
        }

        setFormData({ ...formData, [name]: value });
    };

    if (submitted) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-100 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Thank You!</h3>
                <p className="text-slate-600">Your application has been received. We'll be in touch shortly.</p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-brand-600 font-medium hover:text-brand-700 underline"
                >
                    Submit another application
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <User className="w-6 h-6 mr-2 text-brand-600" />
                Volunteer Registration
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
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none"
                            placeholder="Dr. John Doe"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                        <div className="relative flex">
                            <div className="relative">
                                <select
                                    name="countryCode"
                                    value={formData.countryCode}
                                    onChange={handleChange}
                                    className="h-full pl-3 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-l-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none appearance-none border-r-0"
                                >
                                    <option value="+91">+91 (IND)</option>
                                    <option value="+1">+1 (USA)</option>
                                    <option value="+44">+44 (UK)</option>
                                    <option value="+61">+61 (AUS)</option>
                                    <option value="+81">+81 (JPN)</option>
                                </select>
                            </div>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-4 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-r-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none"
                                placeholder="000-0000"
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                    <div className="relative">
                        <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none appearance-none"
                        >
                            <option value="general">General Support</option>
                            <option value="nurse">Registered Nurse</option>
                            <option value="doctor">Medical Doctor</option>
                            <option value="driver">Ambulance Driver</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Availability / Notes</label>
                    <div className="relative">
                        <Clock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <textarea
                            name="availability"
                            rows="3"
                            value={formData.availability}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none resize-none"
                            placeholder="I am available on weekends..."
                        ></textarea>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-500/30 transform hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                >
                    <span>Submit Registration</span>
                    <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
};

export default VolunteerForm;
