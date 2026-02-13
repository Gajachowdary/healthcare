import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User, Loader, AlertCircle } from 'lucide-react';

// Using a more stable model for free tier
const MODEL_ID = "google/flan-t5-large";
const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;

const AIChatBot = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hello! I'm your MediConnect AI assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Enhanced local logic to simulate AI when server is down
    const getFallbackResponse = (query) => {
        const lowerQuery = query.toLowerCase();

        // Greetings
        if (lowerQuery.match(/\b(hi|hello|hey|greetings)\b/)) return "Hello! I am ready to help you with basic health advice.";

        // Common Symptoms
        if (lowerQuery.includes('fever')) return "For a fever, rest and drink plenty of fluids. You can take paracetamol if needed. If it exceeds 102°F (39°C), consult a doctor.";
        if (lowerQuery.includes('headache')) return "Headaches are often due to stress or dehydration. Drink water and rest in a dark room. If it persists, see a physician.";
        if (lowerQuery.includes('cold') || lowerQuery.includes('flu')) return "Common cold symptoms include runny nose and sore throat. Rest, warm fluids (soup, tea), and steam inhalation can help.";
        if (lowerQuery.includes('cough')) return "For a cough, honey with warm water or ginger tea is soothing. If the cough lasts more than 2 weeks, please check with a doctor.";
        if (lowerQuery.includes('stomach') || lowerQuery.includes('pain')) return "Stomach pain can have many causes. Avoid heavy meals and hydrate. If the pain is sharp or severe, seek medical help immediately.";
        if (lowerQuery.includes('burn')) return "Run cool (not cold) tap water over the burn for 10-20 minutes. Do not apply ice. Cover loosely with a sterile bandage.";

        // Operations
        if (lowerQuery.includes('emergency')) return "🚨 CALL 112 OR 911 IMMEDIATELY. Do not rely on an AI for life-threatening emergencies.";
        if (lowerQuery.includes('appointment') || lowerQuery.includes('book')) return "You can register a patient for an appointment using the 'Patient Registration' tab on the dashboard.";
        if (lowerQuery.includes('volunteer')) return "To join us, please fill out the 'Volunteer Registration' form available on the dashboard.";

        // Default safe answer
        return "I'm having trouble accessing my main database right now, but I'm here. For specific medical diagnosis, please consult a real doctor. I can help with general wellness tips!";
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const payload = { inputs: input };
            const response = await axios.post(
                `https://api-inference.huggingface.co/models/${MODEL_ID}`,
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${HF_TOKEN}`,
                        "Content-Type": "application/json",
                    },
                    timeout: 8000
                }
            );

            let botResponse = response.data[0]?.generated_text;
            setMessages(prev => [...prev, { role: 'assistant', content: botResponse || "I didn't get a response." }]);

        } catch (error) {
            console.error("AI Error:", error);
            // Smart Fallback
            const fallbackMessage = getFallbackResponse(input);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: fallbackMessage,
                isFallback: true
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col h-[600px] overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-brand-50 flex items-center space-x-2">
                <div className="bg-brand-500 p-2 rounded-lg">
                    <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">MediConnect AI <span className="text-xs font-normal text-slate-500">(v3.0 Smart)</span></h3>
                    <p className="text-xs text-slate-500 flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                        Online
                    </p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user'
                                ? 'bg-brand-600 text-white rounded-tr-none shadow-md shadow-brand-500/20'
                                : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none shadow-sm'
                                }`}
                        >
                            <div className="flex items-start space-x-2">
                                {msg.role !== 'user' && <Bot className="h-4 w-4 mt-1 opacity-50 shrink-0" />}
                                <div>
                                    <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</div>
                                    {msg.isFallback && (
                                        <p className="text-[10px] text-slate-400 mt-1 italic flex items-center">
                                            <AlertCircle className="w-3 h-3 mr-1" />
                                            Smart Response (Server Busy)
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white rounded-2xl rounded-tl-none p-4 border border-slate-100 shadow-sm flex items-center space-x-2">
                            <Loader className="h-4 w-4 animate-spin text-brand-600" />
                            <span className="text-sm text-slate-500">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={sendMessage} className="p-4 bg-white border-t border-slate-100">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about fever, headaches, flu..."
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="bg-brand-600 text-white p-3 rounded-xl hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-500/30"
                    >
                        <Send className="h-5 w-5" />
                    </button>
                </div>
                <p className="text-xs text-center text-slate-400 mt-2">
                    AI can make mistakes. Consider checking important information.
                </p>
            </form>
        </div>
    );
};

export default AIChatBot;
