import { useState } from 'react'
import dayjs from "dayjs";
import { Chatbot } from 'supersimpledev';
import LoadImage from '../assets/loading-spinner.gif';
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}) {
            const [inputText, setInputText] = useState('');

            function saveInputText(event){
                setInputText(event.target.value);
            }

            async function sendMessage(){
                setInputText('');
                const newChatMessages = [
                    ...chatMessages,
                    {
                        message: inputText,
                        sender : 'user',
                        id: crypto.randomUUID(),
                        time: dayjs().valueOf()
                    }
                ];

                setChatMessages(newChatMessages);

                setChatMessages([
                    ...newChatMessages,{
                        message: <img src={LoadImage}  className="load" />,
                        sender:'robot',
                        id: crypto.randomUUID(),
                        time: dayjs().valueOf()
                    }
                ]);


                const response=await Chatbot.getResponseAsync(inputText);
                setChatMessages([
                    ...newChatMessages,{
                        message: response,
                        sender:'robot',
                        id: crypto.randomUUID()
                    }
                ]);

                //setInputText('');
            }

            function handelKeyDown(event){
                if(event.key === 'Enter'){
                    sendMessage();
                }
                if(event.key === 'Escape'){
                    setInputText('');
                }
            }

            function clearMessages(){
                setChatMessages([]);
            }

            return (
                <div className="input-container">
                    <input placeholder="Send a message to Chatbot" size="30"
                    onChange={saveInputText}
                    onKeyDown={handelKeyDown}
                    value={inputText} className="input-bar"/>
                    <button className="send"
                    onClick={sendMessage}>Send</button>
                    <button className='clear'
                    onClick={clearMessages}>Clear</button>
                </div>
            );
        }
