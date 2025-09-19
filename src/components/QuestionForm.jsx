import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Send, Loader2, MessageCircle } from "lucide-react";

const questionSchema = yup.object().shape({
    question: yup.string().required("Please enter a question"),
});

export default function QuestionForm({ onAsk, asking }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(questionSchema),
    });

    const submitHandler = (data) => {
        onAsk(data.question);
        reset();
    };

    return (
        <div className="space-y-3">
            <form onSubmit={handleSubmit(submitHandler)} className="space-y-3">
                <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <MessageCircle className="w-5 h-5" />
                    </div>
                    <input
                        {...register("question")}
                        placeholder="Ask something about the PDF..."
                        className="w-full pl-12 pr-24 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700 placeholder-gray-500"
                        disabled={asking}
                    />
                    <button
                        type="submit"
                        className={`
                            absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2
                            ${asking
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-gradient-to-r cursor-pointer from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                            }
                        `}
                        disabled={asking}
                    >
                        {asking ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="text-sm cursor-not-allowed">Thinking...</span>
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4" />
                                <span className="text-sm">Send</span>
                            </>
                        )}
                    </button>
                </div>

                {errors.question && (
                    <div className="flex items-center space-x-2 text-red-600">
                        <div className="w-1 h-4 bg-red-500 rounded-full"></div>
                        <p className="text-sm">{errors.question.message}</p>
                    </div>
                )}
            </form>

            {/* Quick Questions */}
            <div className="flex items-center flex-wrap gap-2">
                <span className="text-xs text-gray-500 font-medium">Quick questions:</span>
                {["What is this document about?", "Key takeaways?", "Main conclusion?"].map((q) => (
                    <button
                        key={q}
                        onClick={() => onAsk(q)}
                        disabled={asking}
                        className="cursor-pointer text-xs px-3 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-600 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {q}
                    </button>
                ))}
            </div>
        </div>
    );
}