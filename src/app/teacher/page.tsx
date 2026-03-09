"use client";

import { useState, useRef, useEffect, FormEvent, ChangeEvent, KeyboardEvent } from "react";
import { useChat } from "ai/react";
import Link from "next/link";

const SUBJECTS = [
  { id: "math", label: "Math", emoji: "🔢", color: "bg-blue-100 border-blue-300 text-blue-700" },
  { id: "science", label: "Science", emoji: "🔬", color: "bg-green-100 border-green-300 text-green-700" },
  { id: "reading", label: "Reading", emoji: "📚", color: "bg-yellow-100 border-yellow-300 text-yellow-700" },
  { id: "history", label: "History", emoji: "🏛️", color: "bg-orange-100 border-orange-300 text-orange-700" },
  { id: "english", label: "English", emoji: "✏️", color: "bg-purple-100 border-purple-300 text-purple-700" },
  { id: "geography", label: "Geography", emoji: "🌍", color: "bg-teal-100 border-teal-300 text-teal-700" },
];

const AGE_GROUPS = [
  { id: "6-8", label: "6 – 8", emoji: "🌱" },
  { id: "9-11", label: "9 – 11", emoji: "🌿" },
  { id: "12-14", label: "12 – 14", emoji: "🌳" },
];

export default function TeacherPage() {
  const [subject, setSubject] = useState<string | null>(null);
  const [ageGroup, setAgeGroup] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, status } = useChat({
    api: "/api/teacher",
    body: { subject, ageGroup },
    initialMessages: [],
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleStart = () => {
    if (subject && ageGroup) setStarted(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const form = e.currentTarget.form;
      if (form) form.requestSubmit();
    }
  };

  // Setup screen
  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-3">🎓</div>
            <h1 className="text-3xl font-bold text-neutral-800">AI Teacher</h1>
            <p className="text-neutral-500 mt-2">Your personal learning buddy!</p>
          </div>

          {/* Age group */}
          <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 mb-4">
            <h2 className="font-semibold text-neutral-700 mb-3">How old are you? 🎂</h2>
            <div className="flex gap-3">
              {AGE_GROUPS.map((age) => (
                <button
                  key={age.id}
                  onClick={() => setAgeGroup(age.id)}
                  className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all text-sm ${
                    ageGroup === age.id
                      ? "border-pink-400 bg-pink-50 text-pink-700 shadow-sm"
                      : "border-neutral-200 text-neutral-600 hover:border-pink-300"
                  }`}
                >
                  <div className="text-xl mb-1">{age.emoji}</div>
                  {age.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subject */}
          <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 mb-6">
            <h2 className="font-semibold text-neutral-700 mb-3">What do you want to learn? 📖</h2>
            <div className="grid grid-cols-3 gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSubject(s.id)}
                  className={`py-3 px-2 rounded-xl border-2 font-medium transition-all text-sm flex flex-col items-center gap-1 ${
                    subject === s.id
                      ? `border-current ${s.color} shadow-sm`
                      : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <span className="text-xl">{s.emoji}</span>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Start button */}
          <button
            onClick={handleStart}
            disabled={!subject || !ageGroup}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-lg shadow-md hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Let&apos;s Learn! 🚀
          </button>

          <div className="text-center mt-4">
            <Link href="/" className="text-sm text-neutral-400 hover:text-neutral-600">
              ← Back to Component Generator
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentSubject = SUBJECTS.find((s) => s.id === subject);

  // Chat screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-neutral-100 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{currentSubject?.emoji}</span>
          <div>
            <h1 className="font-bold text-neutral-800">{currentSubject?.label} Tutor</h1>
            <p className="text-xs text-neutral-400">Ages {ageGroup}</p>
          </div>
        </div>
        <button
          onClick={() => { setStarted(false); setSubject(null); setAgeGroup(null); }}
          className="text-sm text-neutral-400 hover:text-neutral-600 border border-neutral-200 rounded-lg px-3 py-1.5 transition-colors"
        >
          Change subject
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-2xl mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">{currentSubject?.emoji}</div>
            <p className="text-neutral-600 font-medium text-lg">Hi there! 👋</p>
            <p className="text-neutral-400 text-sm mt-1 max-w-xs mx-auto">
              Ask me anything about {currentSubject?.label}, or say &quot;teach me something cool!&quot;
            </p>
          </div>
        )}

        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-sm mr-2 flex-shrink-0 mt-1">
                  🎓
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-br-sm"
                    : "bg-white border border-neutral-100 text-neutral-800 shadow-sm rounded-bl-sm"
                }`}
              >
                {message.content}
              </div>
              {message.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm ml-2 flex-shrink-0 mt-1">
                  👦
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-sm mr-2 flex-shrink-0">
                🎓
              </div>
              <div className="bg-white border border-neutral-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1 items-center">
                  <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-neutral-100 p-4">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex gap-2">
          <textarea
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={`Ask about ${currentSubject?.label}...`}
            disabled={isLoading}
            rows={1}
            className="flex-1 px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 resize-none focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300 transition-all text-sm placeholder:text-neutral-400"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium text-sm transition-all hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Send 🚀
          </button>
        </form>
        <p className="text-center text-xs text-neutral-300 mt-2">Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
}
