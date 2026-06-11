import { Outlet, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getConversations } from "../../services/messageService";
import { getUserFromStorage } from "../../utils/auth";
import { io } from "socket.io-client";
import { useRef } from "react";
import api from "../../services/api";
const Messages = () => {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socket = useRef();
  const navigate = useNavigate();
  const { userId } = useParams();
  const user = getUserFromStorage();
  const role = user?.role;

  const [users, setUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const isChatOpen = Boolean(userId);

  useEffect(() => {
    if (!user?.id) return;

    socket.current = io(import.meta.env.VITE_API_BASE_URL);

    socket.current.emit("addUser", user.id);

    socket.current.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.current.disconnect();
    };
  }, [user?.id]);

  useEffect(() => {
    if (!socket.current) return;

    const handleTyping = (data) => {
      // sirf current chat ke liye show karo
      if (data.sender?.toString() === userId) {
        setTypingUsers([data.sender]);

        setTimeout(() => {
          setTypingUsers([]);
        }, 1500);
      }
    };

    socket.current.on("typing", handleTyping);

    return () => {
      socket.current.off("typing", handleTyping);
    };
  }, [userId]);

  const fetchConversations = async () => {
    try {
      const res = await getConversations();

      const formatted = res.data
        .filter((c) => c.status === "accepted")
        .map((c) => {
          const otherUser =
            c.senderId?._id === user.id ? c.receiverId : c.senderId;

          return {
            id: otherUser?._id,
            name: otherUser?.name,
            img: otherUser?.profilePic,
          };
        });

      setUsers(formatted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  return (
    <div className="h-[calc(100vh-80px)] flex bg-white rounded-xl shadow overflow-hidden">
      {" "}
      {/* LEFT */}
      <div
        className={`
    ${userId ? "hidden  md:flex" : "flex"} 
    w-full md:w-[30%] border-r flex-col
  `}
      >
        {/* <div
        className="
    flex
    w-full md:w-[30%] border-r flex-col
  "
      > */}
        <div className="p-4 border-b font-semibold">Messages</div>

        <div className="flex-1 overflow-y-auto scroll-smooth">
          {" "}
          {users.length === 0 ? (
            <p className="p-4 text-sm text-gray-500 text-center">
              No conversations yet
            </p>
          ) : (
            users.map((u) => (
              <div
                key={u.id}
                onClick={() =>
                  navigate(u.id, {
                    state: {
                      name: u.name,
                      img: u.img,
                    },
                  })
                }
                className={`flex items-center gap-3 px-3 py-2 sm:p-3 min-h-[60px] cursor-pointer transition
      ${userId === u.id ? "bg-blue-100 font-semibold" : "hover:bg-gray-100"}`}
              >
                {/* Avatar */}
                <div className="relative">
                  <img
                    src={u.img || "https://i.pravatar.cc/100"}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  />

                  {/* 🟢 Online indicator */}
                  {onlineUsers.includes(u.id) && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <p className="font-medium text-sm sm:text-base">{u.name}</p>
                  <p className="text-xs text-gray-500">
                    {typingUsers.includes(u.id) ? (
                      <span className="text-green-500">Typing...</span>
                    ) : (
                      "Start conversation..."
                    )}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      {/* RIGHT */}
      <div
        className={`
    flex-1 w-full flex flex-col
    ${isChatOpen ? "flex" : "hidden md:flex"}
  `}
      >
        {/* BACK HEADER */}
        {isChatOpen && (
          <div className="md:hidden flex items-center gap-2 p-3 border-b bg-white z-10">
            <button
              onClick={() => navigate(`/${role}/messages`)}
              className="text-lg"
            >
              ←
            </button>
            <span className="text-sm font-medium">Chats</span>
          </div>
        )}

        {/* CHAT AREA */}
        <div className="flex-1 min-h-0">
          {userId ? (
            <Outlet />
          ) : (
            <div className="flex items-center justify-center h-full text-sm sm:text-base text-gray-500">
              Select a conversation
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
