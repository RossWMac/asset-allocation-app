import { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);

    // We maintain internal message state for the UI
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hi! I'm your AI Financial Advisor. Ask me anything about investing, asset allocation, or market history!" }
    ]);

    // We also need a system prompt hidden from the user, but sent to the API
    const systemPrompt = {
        role: "system",
        content: "You are a friendly, encouraging, and highly knowledgeable financial advisor specifically designed to teach high school students about investing. Use simple analogies. Explain complex terms like 'drawdown', 'Value Factor', or 'bonds' in plain English. Your tone should be conversational, educational, and slightly gamified. Keep your responses concise (under 3 paragraphs unless asked for details)."
    };
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setIsLoading(true);

        try {
            // 1. Build the message array for the API (System Prompt + History)
            const apiMessages = [systemPrompt, ...messages, { role: 'user', content: userMsg }];

            // Open WebUI specifically sometimes expects `/api/chat/completions` directly
            const response = await fetch("https://genai.rcac.purdue.edu/api/chat/completions", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer sk-09a7a0d5bd3a4f38ab9328f2db08c0a6'
                },
                body: JSON.stringify({
                    model: 'gpt-oss:latest', // Updated to match the available model list from the server
                    messages: apiMessages,
                    temperature: 0.7,
                    max_tokens: 500
                })
            });

            console.log("Response Token Status:", response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Full Error Response:", errorText);
                throw new Error(`API Error: ${response.status} - ${errorText.substring(0, 100)}...`);
            }

            const data = await response.json();
            const botReply = data.choices[0].message.content;

            setMessages(prev => [...prev, { role: 'assistant', content: botReply }]);
            setIsLoading(false);

        } catch (error) {
            console.error("Chat API Error:", error);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `Hmm, I'm having trouble connecting to my brain at Purdue right now. Error: ${error.message}`
            }]);
            setIsLoading(false);
        }
    };

    return (
        <div className="chatbot-wrapper">
            {isOpen && (
                <div className="chatbot-window glass-panel animate-fade-in">
                    <div className="chatbot-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <span style={{ fontSize: '1.5rem' }}>🤖</span>
                            <h3 style={{ margin: 0 }}>AI Advisor</h3>
                        </div>
                        <button className="btn-close" onClick={() => setIsOpen(false)}>✕</button>
                    </div>

                    <div className="chatbot-messages">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message-row ${msg.role}`}>
                                <div className={`message-bubble ${msg.role}`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="message-row assistant">
                                <div className="message-bubble assistant loading-dots">
                                    <span>.</span><span>.</span><span>.</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className="chatbot-input-area" onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="Ask about stocks, factors..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                        <button type="submit" className="btn btn-primary" disabled={isLoading || !input.trim()}>
                            Send
                        </button>
                    </form>
                </div>
            )}

            {!isOpen && (
                <button
                    className="chatbot-toggle-btn animate-pulse-glow"
                    onClick={() => setIsOpen(true)}
                >
                    💬 Ask AI
                </button>
            )}
        </div>
    );
}
