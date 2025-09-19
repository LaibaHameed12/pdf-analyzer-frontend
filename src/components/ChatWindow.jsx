import React, { useRef, useEffect } from "react";
import { FileText, Sparkles } from "lucide-react";
import Message from "./Message";

export default function ChatWindow({ messages }) {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    if (messages.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center">
                    <div className="inline-flex p-6 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl mb-4">
                        <FileText className="w-12 h-12 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Ready to Analyze</h3>
                    <p className="text-gray-500 max-w-md">
                        Upload a PDF document to get an instant summary, key highlights,
                        category classification, and start asking questions about the content.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-h-screen flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {messages.map((msg, i) => (
                <Message key={i} sender={msg.sender} content={msg.content} />
            ))}
            <div ref={messagesEndRef} />
        </div>
    );
}