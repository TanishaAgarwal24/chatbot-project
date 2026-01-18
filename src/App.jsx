import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import { Chatbot } from 'supersimpledev';
import './App.css'


function App() {
    const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || []);

    useEffect(() => {
        Chatbot.addResponses({
            'hi': 'Hello!, how can I help you?',
            'name': 'Robo',
            'goodbye': 'Goodbye. Have a great day!',
            'give me a unique id': function () {
                return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
            }
        });

    }, []);

    useEffect(() => {
        localStorage.setItem('messages', JSON.stringify(chatMessages));
    }, [chatMessages]);

    return (
        <div className="app-con">
            {chatMessages.length === 0 && <p className="welcome">Welcome to the chatbot project! send a message using the textbot below!</p>}
            <ChatMessages chatMessages={chatMessages} />
            <ChatInput
                chatMessages={chatMessages}
                setChatMessages={setChatMessages} />
        </div>
    );
}

export default App
