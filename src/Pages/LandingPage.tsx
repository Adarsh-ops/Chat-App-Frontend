import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import '../Css/LandingPage.css'

export function LandingPage() {
    const [showInput, setShowInput] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null)
    const [rooms,setRooms]=useState<string[]>([])
    const navigate = useNavigate()

    function RoomCodeGenerator() {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            code += characters[randomIndex];
        }
        return code;
    }

    return <div>
        <div className="fancy-bg flex items-center justify-center min-h-screen">
            <div className="block max-w-sm p-4 border border-gray-300 rounded-xl shadow-lg animate-color flex flex-col gap-4 max-h-[80vh]">
                <div className='text-4xl font-bold tracking-tight leading-tight drop-shadow-sm font-sans'>You're ready to chat! Create a Room or Join one! 
                </div>
                <button type="button" className="text-white fancy-button font-medium rounded-lg text-sm px-6 py-3 text-center inline-flex justify-center shadow-lg cursor-pointer" onClick={() => {
                    const randomId = RoomCodeGenerator();
                    navigate('/chat/'+randomId)
                    setRooms(code=> [...code, randomId]);
                }}>
                    Create Room
                    <svg className="rtl:rotate-180 w-4 h-4 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                    </svg>
                </button>
                <button type="button" className="text-white fancy-button font-medium rounded-lg text-sm px-6 py-3 text-center inline-flex justify-center shadow-lg cursor-pointer" onClick={() => {
                    setShowInput(!showInput)
                }}>
                    Join Room
                </button>
                {showInput && (
                    <div className="relative">
                        <input ref={inputRef}
                            className="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="Enter room code" required/>
                        <button
                            type="submit"
                            className="text-white absolute end-2.5 bottom-2.5 fancy-button font-medium rounded-lg text-sm px-4 py-2 cursor-pointer" onClick={()=>{
                                //@ts-ignore
                                if(inputRef.current.value.trim().length===5){
                                    //@ts-ignore
                                    navigate('/chat/'+inputRef.current.value)
                                }
                                else{
                                    alert('Enter a 5-character code!')
                                }
                            }}>
                            Join
                        </button>
                    </div>
                )}
            </div>
        </div>
    </div>
}