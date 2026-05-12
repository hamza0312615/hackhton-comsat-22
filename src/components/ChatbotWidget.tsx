"use client";

import { useState, useRef, useEffect } from "react";
import { Doctor } from "@/types";
import { processChatbotFlow, ChatMessage } from "@/lib/chatbot-agent";
import { MessageCircle, X, Send, Bot } from "lucide-react";

interface ChatbotWidgetProps {
  doctor: Doctor;
}

export function ChatbotWidget({ doctor }: ChatbotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState<Record<string, string>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initChat = async () => {
      setIsOpen(true);
      if (messages.length === 0) {
          const res = await processChatbotFlow(doctor, 0, {});
          setMessages([{ role: 'bot', text: res.reply }]);
          setStep(res.nextStep);
      }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || step === -1 || step === 5) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");

    // Update user data based on step
    const newUserData = { ...userData };
    if (step === 1) newUserData.name = userMsg;
    if (step === 2) newUserData.phone = userMsg;
    if (step === 3) newUserData.symptoms = userMsg;
    if (step === 4) newUserData.preference = userMsg;
    setUserData(newUserData);

    // Get bot reply
    setTimeout(async () => {
        const res = await processChatbotFlow(doctor, step, newUserData);
        setMessages(prev => [...prev, { role: 'bot', text: res.reply }]);
        setStep(res.nextStep);
    }, 500); // Small delay for realism
  };

  if (!isOpen) {
    return (
      <button
        onClick={initChat}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center group z-50"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden">
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center gap-2">
           <Bot className="w-5 h-5" />
           <span className="font-bold">Assistant - Dr. {doctor.name.split(' ')[1]}</span>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-blue-100 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="h-80 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              msg.role === 'user'
                ? 'bg-blue-600 text-white rounded-tr-sm'
                : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 border-t bg-white flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          disabled={step === -1 || step === 5}
          className="flex-grow px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
        />
        <button
          onClick={handleSend}
          disabled={step === -1 || step === 5 || !input.trim()}
          className="bg-blue-600 text-white p-2 rounded-xl disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
