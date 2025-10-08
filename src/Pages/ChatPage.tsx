import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import '../Css/ChatPage.css'

export function ChatPage() {
    let { id } = useParams();
    let [messages, setMessages] = useState<{ message: string, senderId: string }[]>([
        { message: 'Welcome to this chat! Share your Room Code with others to join! ', senderId: 'initial' },
        { message: 'Your Room Code: ' + id, senderId: 'initial' }
    ]);

    let userIdRef = useRef<string>('');
    //@ts-ignore
    let inputRef = useRef<HTMLInputElement>('');
    //@ts-ignore
    let wsRef = useRef();
    useEffect(() => {
        const ws = new WebSocket('wss://chat-app-backend-pdie.onrender.com');//Connection

        wsRef.current = ws;

        ws.onopen = () => { //After connected then send 
            userIdRef.current = `user-${Date.now()}`
            ws.send(JSON.stringify({//Sending to server
                "type": "join",
                "payload": {
                    "roomId": id,
                    "senderId": userIdRef.current
                }
            }))
        }
        ws.onmessage = (event) => { //Message from server
            const parsed = JSON.parse(event.data)
            if (parsed.payload.senderId !== userIdRef.current) {
                setMessages(m => [...m, { message: parsed.payload.message, senderId: parsed.payload.senderId }])
            }
        }

        return () => { ws.close(); }
    }, [])


    async function onClickHandler() {
        if (inputRef.current.value) {
            //@ts-ignore
            setMessages((prev) => [
                ...prev,
                { message: inputRef.current?.value, senderId: userIdRef.current }
            ]);
            //@ts-ignore
            await wsRef.current.send(JSON.stringify({
                "type": "chat",
                "payload": {
                    //@ts-ignore
                    "message": inputRef.current?.value,
                    "senderId": userIdRef.current
                }
            }));
            inputRef.current.value = '';
        }
    }

    return (
        <div className='fancy-bg h-screen '>
            <div className='flex justify-center items-center flex-col sm:p-6 p-3'>
                <div className='bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-900 rounded-lg shadow-md focus:ring-4 focus:outline-none focus:ring-gray-500 dark:focus:ring-gray-700 dark:border-gray-900 max-w-md sm:max-w-2xl flex flex-col'>
                    <div className='h-[80vh] md:h-[75vh] p-2 pb-4 flex flex-col gap-4 items-start overflow-y-auto custom-scrollbar'>
                        {messages.map((m, index) => (
                            <div
                                key={index}
                                className={`px-4 py-2 rounded-sm text-xl ${m.senderId === userIdRef.current
                                    ? 'bg-gradient-to-br from-blue-800 to-cyan-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 
                                    dark:focus:ring-cyan-700 text-white font-bold self-end mb-2 font-bold tracking-tight text-gray-900 dark:text-white rounded-tr-none'
                                    : 'bg-gradient-to-br from-black to-gray-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-gray-500 dark:focus:ring-gray-700 text-white font-bold self-start mb-2 font-bold tracking-tight text-gray-900 dark:text-white rounded-tl-none'
                                    }`}>
                                {m.message}
                            </div>
                        )
                        )}
                    </div>
                    <div className="flex items-center p-4 gap-2 sm:gap-3 flex-wrap">
                        <input
                            type="text"
                            placeholder="Send Message..."
                            className="flex-1 min-w-0 bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2.5 sm:p-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            ref={inputRef}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    onClickHandler();
                                }
                            }}
                        />
                        <button
                            data-ripple-light="true"
                            className="bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg px-5 sm:px-6 py-3 text-center text-white text-lg"
                            type="button"
                            onClick={onClickHandler}
                        >
                            Send&gt;
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}