"use client";

import { useState, useRef, useEffect } from "react";
import AppNav from "@/components/AppNav";
import ChatText from "@/components/ChatText";
import { CHAT_NOTICE } from "@/lib/brand";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const SAMPLE_QUESTIONS = [
    { emoji: "🌍", text: "What is the HEART Score?" },
    { emoji: "📊", text: "Compare USA and China HEART Scores for 2025" },
    { emoji: "🏆", text: "Which country ranks highest in the G20 for 2025?" },
    { emoji: "📈", text: "Show me India's HEART Score trend from 2019 to 2025" },
    { emoji: "🔮", text: "What is the forecast for Saudi Arabia's Heart Score in 2030?" },
    { emoji: "💡", text: "Why does the USA have a high HAR but lower HV?" },
];

export default function AssistantPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollBoxRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Scroll only the chat box, never the browser window. (scrollIntoView also
    // scrolled the page itself, so the window jumped down to the footer on send.)
    const scrollToBottom = () => {
        const box = scrollBoxRef.current;
        if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const sendMessage = async (text?: string) => {
        const userMessage = (text || input).trim();
        if (!userMessage || loading) return;

        setInput("");
        const newMessages: Message[] = [
            ...messages,
            { role: "user", content: userMessage },
        ];
        setMessages(newMessages);
        setLoading(true);

        try {
            const response = await fetch("/api/heart-chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMessage }),
            });

            const data = await response.json().catch(() => ({} as any));

            if (response.status === 429) {
                setMessages([
                    ...newMessages,
                    {
                        role: "assistant",
                        content: data?.error || "You've reached your daily message limit. Please try again after midnight UTC.",
                    },
                ]);
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data?.error || `Failed to get response (${response.status})`
                );
            }

            setMessages([
                ...newMessages,
                { role: "assistant", content: data.reply },
            ]);
        } catch (error: any) {
            console.error("Error:", error);
            setMessages([
                ...newMessages,
                {
                    role: "assistant",
                    content: `Sorry, I encountered an error. ${error?.message || "Please try again."}`,
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        setMessages([]);
        setInput("");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-brand-50">
            <AppNav />

            <div className="relative container mx-auto px-4 py-6 max-w-5xl flex flex-col min-h-screen">
                {/* Header */}
                <div className="mb-6 animate-fadeIn">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-800 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/25">
                                    <span className="text-white text-xl">🤖</span>
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-50 animate-pulse" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">HEART-AI</h1>
                                <p className="text-sm text-brand-600">
                                    Powered by HEART Score Economic Model
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {messages.length > 0 && (
                                <button
                                    onClick={clearChat}
                                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 font-medium rounded-xl transition-all duration-300 text-sm border border-gray-200"
                                >
                                    ✨ New Chat
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Chat Container */}
                <div className="flex-1 flex flex-col bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden animate-fadeIn" style={{ animationDelay: "0.1s", minHeight: "0" }}>
                    {/* Messages Area */}
                    <div ref={scrollBoxRef} className="flex-1 overflow-y-auto p-6" data-clarity-mask="true" style={{ minHeight: "400px", maxHeight: "calc(100vh - 320px)" }}>
                        {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <div className="mb-8">
                                    <div className="w-20 h-20 bg-gradient-to-br from-brand-100 to-sky-50 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-brand-200">
                                        <span className="text-4xl">💬</span>
                                    </div>
                                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                                        Hi there! 👋
                                    </h2>
                                    <p className="text-gray-500 max-w-md">
                                        I&apos;m HEART-AI, your assistant for the HEART Score Economic
                                        Model. Ask me about countries, rankings, forecasts, or
                                        methodology.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
                                    {SAMPLE_QUESTIONS.map((q, i) => (
                                        <button
                                            key={i}
                                            onClick={() => sendMessage(q.text)}
                                            className="group text-left p-4 bg-gray-50 hover:bg-brand-50 rounded-xl border border-gray-200 hover:border-brand-300 transition-all duration-300"
                                        >
                                            <span className="text-lg mr-2">{q.emoji}</span>
                                            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                                                {q.text}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {messages.map((message, index) => (
                                    <div
                                        key={index}
                                        className={`flex ${message.role === "user"
                                            ? "justify-end"
                                            : "justify-start"
                                            } animate-fadeIn`}
                                    >
                                        <div
                                            className={`max-w-[85%] ${message.role === "user"
                                                ? "bg-gradient-to-r from-brand-600 to-brand-800 text-white rounded-2xl rounded-br-md shadow-lg shadow-brand-500/20"
                                                : "bg-gray-100 text-gray-800 rounded-2xl rounded-bl-md border border-gray-200"
                                                } px-5 py-3`}
                                        >
                                            {message.role === "assistant" && (
                                                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
                                                    <div className="w-5 h-5 bg-gradient-to-r from-brand-500 to-brand-700 rounded-full flex items-center justify-center">
                                                        <span className="text-white text-[10px] font-bold">H</span>
                                                    </div>
                                                    <span className="text-xs font-medium text-brand-600">
                                                        HEART-AI
                                                    </span>
                                                </div>
                                            )}
                                            <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                                {message.role === "assistant" ? <ChatText content={message.content} /> : message.content}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                {loading && (
                                    <div className="flex justify-start animate-fadeIn">
                                        <div className="bg-gray-100 rounded-2xl rounded-bl-md px-5 py-4 border border-gray-200">
                                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
                                                <div className="w-5 h-5 bg-gradient-to-r from-brand-500 to-brand-700 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-[10px] font-bold">H</span>
                                                </div>
                                                <span className="text-xs font-medium text-brand-600">
                                                    HEART-AI is thinking...
                                                </span>
                                            </div>
                                            <div className="flex gap-1.5">
                                                <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce-dot" />
                                                <div
                                                    className="w-2 h-2 bg-brand-400 rounded-full animate-bounce-dot"
                                                    style={{ animationDelay: "0.2s" }}
                                                />
                                                <div
                                                    className="w-2 h-2 bg-brand-400 rounded-full animate-bounce-dot"
                                                    style={{ animationDelay: "0.4s" }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="border-t border-gray-200 p-4 bg-gray-50">
                        <div className="flex gap-3 items-end">
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyPress}
                                placeholder="Ask about HEART scores, countries, rankings, or methodology..."
                                className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 resize-none transition-all text-sm"
                                rows={2}
                                disabled={loading}
                            />
                            <button
                                onClick={() => sendMessage()}
                                disabled={loading || !input.trim()}
                                aria-label="Send message"
                                className="bg-gradient-to-r from-brand-600 to-brand-800 text-white rounded-xl px-5 py-3 hover:from-brand-500 hover:to-brand-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transform hover:scale-105 disabled:transform-none disabled:shadow-none"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-[12.5px] leading-snug text-slate-500 mt-2 ml-1">
                            {CHAT_NOTICE}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-1 ml-1">
                            Press Enter to send · Shift+Enter for new line
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
