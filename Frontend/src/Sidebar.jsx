import "./Sidebar.css";
import { useContext, useEffect, useState } from "react";
import { MyContext } from "./MyContext";
import { v1 as uuidv1 } from "uuid";
const API_URL = import.meta.env.VITE_API_URL;

function Sidebar() {
    const { allThreads, setAllThreads, currThreadId, setCurrThreadId, setNewChat, setPrevChats, sidebarOpen, setSidebarOpen, setPrompt, setReply } = useContext(MyContext);
    const [openMenu, setOpenMenu] = useState(null);


    const getAllThreads = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/thread")
            const res = await response.json();
            const filteredData = res.map(thread => ({ threadId: thread.threadId, title: thread.title }));
            // console.log(filteredData);
            setAllThreads(filteredData);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getAllThreads();
    }, [currThreadId])

    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
        setOpenMenu(null);
    };

    const changeThread = async (newTheadId) => {
        setOpenMenu(null);
        setCurrThreadId(newTheadId);

        try {
            const response = await fetch(`${API_URL}/api/thread/${newTheadId}`);
            const res = await response.json();
            console.log(res);
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        } catch (err) {
            console.log(err);
        }
    };

    const handleMenuClick = (e, threadId) => {
        e.stopPropagation();
        setOpenMenu(openMenu === threadId ? null : threadId);
    };

    const deleteThread = async (threadId) => {
        try {
            const response = await fetch(`${API_URL}/api/thread/${threadId}`, { method: "DELETE" });
            const res = await response.json();
            console.log(res);

            //update thread re-render
            setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));

            if (threadId === currThreadId) {
                createNewChat();
            }
        } catch (err) {
            console.log(err);
        }
    };


    return (
        <section className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
            <div className="options">
                <div className="logoBox">
                    <h5 className="logo">ChatBot</h5>
                    <i className="fa-solid fa-xmark" onClick={() => setSidebarOpen(false)}></i>
                </div>
                <button onClick={createNewChat}>
                    <i className="fa-solid fa-circle-plus"></i>
                    <span>New chat</span>
                </button>
            </div>


            <div className="history">
                <h5>Chats and tasks</h5>
                <ul>
                    {
                        allThreads?.map((thread, idx) => (
                            <li key={idx} onClick={(e) => changeThread(thread.threadId)} className={thread.threadId === currThreadId ? "highlighted" : ""}>
                                <i className="fa-regular fa-circle"></i>
                                <span>{thread.title}</span>

                                <div className="menuBar" onClick={(e) => handleMenuClick(e, thread.threadId)}><i className="fa-solid fa-ellipsis-vertical"></i></div>

                                {openMenu === thread.threadId && (
                                    <div className="threadMenu">
                                        {/* <div>Rename</div> */}
                                        <div onClick={(e) => {
                                            e.stopPropagation();  //stop event bubbling
                                            deleteThread(thread.threadId);
                                            setOpenMenu(null);
                                        }}>
                                           <i className="fa-solid fa-trash"></i> Delete
                                        </div>
                                    </div>
                                )}
                            </li>
                        ))
                    }
                </ul>
            </div>


            <div className="sign">
                <i className="fa-solid fa-skull"></i>by Mahi Verma
            </div>
        </section>
    )
}

export default Sidebar;