'use client';

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Bot, User, Info, Lightbulb, Tag, FileText, CircleArrowRight } from "lucide-react";

export default function Message({ sender, content }) {
    if (sender === "system") {
        return (
            <div className="flex items-center space-x-2 justify-center">
                <div className="flex items-center space-x-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full">
                    <Info className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-blue-700 font-medium">{content}</span>
                </div>
            </div>
        );
    }

    if (sender === "user") {
        return (
            <div className="flex items-start space-x-3 ml-auto max-w-[80%]">
                <div className="flex-1 flex justify-end">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl rounded-tr-md px-4 py-3 shadow-lg">
                        <p className="text-sm font-medium">{content}</p>
                    </div>
                </div>
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                </div>
            </div>
        );
    }

    if (sender === "ai") {
        // If AI returns structured response (PDF analysis)
        if (content.summary && content.highlights && content.category) {
            return (
                <div className="flex items-start space-x-3 max-w-[90%]">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                        <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md shadow-lg overflow-hidden">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-gray-100">
                                <h3 className="font-semibold text-gray-800 flex items-center">
                                    <FileText className="w-5 h-5 mr-2 text-emerald-600" />
                                    Document Analysis Complete
                                </h3>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Summary Section */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <FileText className="w-4 h-4 text-blue-600" />
                                        </div>
                                        <h4 className="font-semibold text-gray-800">Summary</h4>
                                    </div>
                                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                                        <p className="text-gray-700 leading-relaxed">{content.summary}</p>
                                    </div>
                                </div>

                                {/* Highlights Section */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 bg-yellow-100 rounded-lg flex items-center justify-center">
                                            <Lightbulb className="w-4 h-4 text-yellow-600" />
                                        </div>
                                        <h4 className="font-semibold text-gray-800">Key Highlights</h4>
                                    </div>
                                    <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
                                        <ul className="space-y-2">
                                            {content.highlights.map((point, i) => (
                                                <li key={i} className="flex items-start space-x-3">
                                                    <CircleArrowRight className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-gray-700 text-sm leading-relaxed">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Category Section */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                                            <Tag className="w-4 h-4 text-purple-600" />
                                        </div>
                                        <h4 className="font-semibold text-gray-800">Category</h4>
                                    </div>
                                    <div className="inline-flex">
                                        <span className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 rounded-full text-sm font-medium border border-purple-200">
                                            {content.category}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // For plain Markdown answers
        return (
            <div className="flex items-start space-x-3 max-w-[85%]">
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                    <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-lg">
                        <div className="prose prose-sm max-w-none prose-headings:text-gray-800 prose-p:text-gray-700 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-strong:text-gray-800">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeRaw]}
                            >
                                {content}
                            </ReactMarkdown>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return null;
}