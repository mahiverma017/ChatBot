import "highlight.js/styles/github.css";
import "./Chat.css";
import { useContext, useState, useEffect } from "react";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";



function Chat() {
    const { newChat, prevChats, reply } = useContext(MyContext);
    const [latestReply, setLatestReply] = useState(null);
  


    useEffect(() => {
        if (reply === null) {
            setLatestReply(null);
            return;
        }

        if (!prevChats?.length) return;

        const text = reply.split(" "); // individual words

        let idx = 0;
        const interval = setInterval(() => {
            setLatestReply(text.slice(0, idx + 1).join(" "));

            idx++;
            if (idx >= text.length) clearInterval(interval);
        }, 40);

        return () => clearInterval(interval);
    }, [prevChats, reply]);


    return (
        <>
            {newChat && <h1>Start a New Chat!</h1>}
            <div className="chatArea">
                <div className="chats">
                    {
                        prevChats?.slice(0, -1).map((chat, idx) =>
                            <div className={chat.role === "user" ? "userDiv" : "modelDiv"} key={idx}>
                                {
                                    chat.role === "user" ?
                                        <p className="userMsg">{chat.text} </p> :
                                        <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                                            {chat.text}
                                        </ReactMarkdown>
                                }
                            </div >
                        )
                    }

                    {
                        prevChats?.length > 0 && (
                            <>
                                {
                                    latestReply === null ? (
                                        <div className="modelDiv" key={"typing"}>
                                            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{prevChats[prevChats.length - 1].text}</ReactMarkdown>
                                        </div>
                                    ) : (
                                        <div className="modelDiv" key={"typing"}>
                                            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{latestReply}</ReactMarkdown>
                                        </div>
                                    )
                                }
                            </>
                        )
                    }
                </div > 
            </div>

        </>
    )
}

export default Chat;