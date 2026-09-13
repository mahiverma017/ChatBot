import "./ChatWindow.css";
import Chat from "./Chat"
import { useContext, useState, useEffect } from "react";
import { MyContext } from "./MyContext";
import { BeatLoader } from "react-spinners";
const API_URL = import.meta.env.VITE_API_URL;


function ChatWindow() {
    const { prompt, setPrompt, reply, setReply, currThreadId, prevChats, setPrevChats, setNewChat, sidebarOpen, setSidebarOpen, } = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [ isOpen, setIsOpen] = useState(false);


    const getReply = async () => {
        setLoading(true);
        setNewChat(false);
        console.log("message", prompt, "threadId", currThreadId);
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            })
        };

        try {
            const response = await fetch(`${API_URL}/api/chat`, options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);
        } catch (err) {
            console.log(err);
        }
        setLoading(false);
    };

    // append new chat to prevChats
    useEffect(() => {
        if (prompt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, {
                    role: "user",
                    text: prompt
                }, {
                    role: "model",
                    text: reply
                }]
            ));
        }
        setPrompt("");
    }, [reply]);

    const handleProfileclick = () => {
        setIsOpen(!isOpen);
    }


    return (
        <div className="chatWindow">
            <div className="nav">
                {
                    !sidebarOpen && (
                        <i className="fa-solid fa-bars-staggered sidebarMenu"
                            onClick={() => setSidebarOpen(true)}>
                        </i>
                    )
                }

                <div className="user">
                    <i className="fa-solid fa-circle-user" onClick={handleProfileclick}></i>
                </div>
            </div>
            {
                isOpen && <div className="dropDown">
                    <div className="dropDownItem"><i className="fa-solid fa-gear"></i>Settings</div>
                    <div className="dropDownItem"><i className="fa-solid fa-circle-arrow-up"></i>Upgrade plan</div>
                    <div className="dropDownItem"><i className="fa-solid fa-arrow-right-from-bracket"></i>Log out</div>
                </div>
            }



            <Chat></Chat>
            <BeatLoader id="loader" color="#ff8400" size={8} speedMultiplier={1} loading={loading} />


            <div className="chatInput">
                <div className="inputBox">
                    <input placeholder="Ask anything" value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => e.key === 'Enter' ? getReply() : ''} />
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">
                    ChatBot can make mistakes. Please double-check responses.
                </p>
            </div>

        </div>
    )
}

export default ChatWindow;