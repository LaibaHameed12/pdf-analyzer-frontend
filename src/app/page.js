"use client";

import React, { useState } from "react";
import { useUploadDocumentMutation, useAskQuestionMutation } from "@/redux/slices/document/documentApi";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentDocumentId, clearCurrentDocument } from "@/redux/slices/document/documentSlice";
import { Upload, FileText, MessageCircle, RotateCcw, Loader2 } from "lucide-react";

import ChatWindow from "@/components/ChatWindow";
import QuestionForm from "@/components/QuestionForm";

export default function ChatPage() {
  const dispatch = useDispatch();
  const [messages, setMessages] = useState([]);
  const [fileError, setFileError] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState(null);

  const [uploadDocument, { isLoading: uploading }] = useUploadDocumentMutation();
  const [askQuestion, { isLoading: asking }] = useAskQuestionMutation();
  const currentDocId = useSelector((s) => s.document.currentDocumentId);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError(null);

    try {
      const res = await uploadDocument(file).unwrap();
      dispatch(setCurrentDocumentId(res.documentId));
      setUploadedFileName(file.name);

      // Filter out any previous "Please upload a PDF first" messages
      setMessages((prev) => [
        ...prev.filter(msg => msg.content !== "Please upload a PDF first."),
        { sender: "system", content: "PDF uploaded successfully." },
        { sender: "ai", content: res }, // structured response
      ]);
    } catch (err) {
      const msg = err?.data?.message || "Upload failed";
      setFileError(msg);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === 'application/pdf') {
      const fakeEvent = { target: { files: [file] } };
      handleFileChange(fakeEvent);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleAsk = async (question) => {
    if (!currentDocId) {
      setMessages((prev) => [
        ...prev,
        { sender: "system", content: "Please upload a PDF first." },
      ]);
      return;
    }

    setMessages((prev) => [...prev, { sender: "user", content: question }]);

    try {
      const res = await askQuestion({ id: currentDocId, question }).unwrap();
      setMessages((prev) => [...prev, { sender: "ai", content: res.answer }]);
    } catch (err) {
      const msg = err?.data?.message || "Failed to get answer";
      setMessages((prev) => [...prev, { sender: "system", content: msg }]);
    }
  };

  const handleClear = () => {
    dispatch(clearCurrentDocument());
    setMessages([]);
    setUploadedFileName(null);
  };

  return (
    <div className="p-4">
      <div className="max-w-6xl mx-auto h-screen flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl mb-6 p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Smart PDF Analyzer
                </h1>
                <p className="text-sm text-gray-600">Upload, analyze, and chat with your documents</p>
              </div>
            </div>
            {currentDocId && (
              <button
                onClick={handleClear}
                className="flex items-center cursor-pointer space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors duration-200 text-gray-600"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="text-sm font-medium">New Analysis</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 flex gap-6">
          {/* Upload Section */}
          <div className="w-80 flex flex-col">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-blue-500" />
                Upload Document
              </h2>

              <div
                className={`
                  relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
                  ${isDragOver
                    ? 'border-blue-400 bg-blue-50'
                    : uploading
                      ? 'border-gray-300 bg-gray-50'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
                  }
                `}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  disabled={uploading}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                {uploading ? (
                  <div className="flex flex-col items-center space-y-3">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    <p className="text-sm font-medium text-blue-600">Processing PDF...</p>
                    <div className="w-full bg-blue-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full animate-pulse w-3/4"></div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-4 bg-blue-100 rounded-full">
                      <FileText className="w-8 h-8 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Drop your PDF here</p>
                      <p className="text-sm text-gray-500">or click to browse</p>
                    </div>
                  </div>
                )}
              </div>

              {fileError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{fileError}</p>
                </div>
              )}

              {uploadedFileName && !uploading && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <FileText className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-green-800 truncate">
                        {uploadedFileName}
                      </p>
                      <p className="text-xs text-green-600">Ready for analysis</p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              )}

              {currentDocId && !uploading && !uploadedFileName && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-600 flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    PDF ready for analysis
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Chat Section */}
          <div className="flex-1 flex flex-col mb-10">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 flex-1 flex flex-col overflow-hidden">
              {/* Chat Header */}
              <div className="p-6 border-b border-gray-200/50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2 text-indigo-500" />
                  Analysis & Chat
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {messages.length === 0
                    ? "Upload a PDF to see summary, highlights, and start chatting"
                    : "Ask questions about your document"
                  }
                </p>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-hidden">
                <ChatWindow messages={messages} />
              </div>

              {/* Question Form */}
              <div className="p-6 border-t border-gray-200/50">
                <QuestionForm onAsk={handleAsk} asking={asking} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}