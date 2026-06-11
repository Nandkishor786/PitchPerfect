import { useLocation, useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { useRef } from "react";
import { getUserFromStorage } from "../../utils/auth";
import { io } from "socket.io-client";
import api from "../../services/api";
const MessagePage = () => {
  const socket = useRef();
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);

  const { userId } = useParams(); // 👈 jiske saath chat karni hai
  const location = useLocation();

  // const userName = location.state?.name || "User";
  // const userImg = location.state?.img || "https://i.pravatar.cc/100";

  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState("");

  const bottomRef = useRef();

  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (location.state?.name) {
      setSelectedUser({
        name: location.state.name,
        img: location.state.img,
      });
    } else {
      // fallback API call
      const fetchUser = async () => {
        try {
          const res = await api.get(`/users/${userId}`);
          setSelectedUser(res.data);
        } catch (err) {
          console.log(err);
        }
      };

      if (userId) fetchUser();
    }
  }, [userId, location.state]);
  // const [messages, setMessages] = useState([
  //   { text: "Hello 👋", sender: "them" },
  //   { text: "Hi!", sender: "me" },
  // ]);
  //backend..
  const user = getUserFromStorage();
  const token = user?.token;
  const currentUserId = user?.id;
  console.log("TOKEN:", token);

  useEffect(() => {
    if (!currentUserId) return;

    socket.current = io(import.meta.env.VITE_API_BASE_URL, {
      transports: ["websocket"],
    });

    socket.current.on("connect", () => {
      console.log(" SOCKET CONNECTED:", socket.current.id);
      socket.current.emit("addUser", currentUserId);
    });

    return () => socket.current.disconnect();
  }, [currentUserId]);

  useEffect(() => {
    const handleReceive = (data) => {
      console.log("RECEIVED:", data);

      // FIX: check both sides
      if (
        data.sender?.toString() !== userId &&
        data.sender?.toString() !== currentUserId
      ) {
        return;
      }

      // //  NEW: seen emit immediately
      // socket.current.emit("seenMessages", {
      //   sender: data.sender, // jisne message bheja
      //   receiver: currentUserId, // jo dekh raha
      // });

      setMessages((prev) => [
        ...prev,
        {
          _id: Date.now().toString(),
          sender: data.sender,
          text: data.text,
          seen: false,
        },
      ]);

      // NEW ADD
      if (data.sender?.toString() === userId) {
        socket.current.emit("seenMessages", {
          sender: userId,
        });

        api.put(
          `/messages/seen/${userId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }
    };

    socket.current?.on("receiveMessage", handleReceive);

    return () => {
      socket.current?.off("receiveMessage", handleReceive);
    };
  }, [userId, currentUserId]);

  //typing....
  useEffect(() => {
    if (!socket.current) return;

    socket.current.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.current.off("getOnlineUsers");
    };
  }, [currentUserId]);

  useEffect(() => {
    if (!socket.current) return;

    const handleTyping = (data) => {
      // sirf current chat ke liye show karo
      if (data.sender?.toString() === userId) {
        setTypingUser(data.sender);

        setTimeout(() => {
          setTypingUser(null);
        }, 1500);
      }
    };

    socket.current.on("typing", handleTyping);

    return () => {
      socket.current.off("typing", handleTyping);
    };
  }, [userId]);

  // useEffect(() => {
  //   if (!socket.current || !userId) return;

  //   return () => clearTimeout(timeout);
  // }, [userId, currentUserId]);

  // useEffect(() => {
  //   if (!userId) return;

  //   axios.put(
  //     `http://localhost:5000/api/messages/seen/${userId}`,
  //     {},
  //     {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     },
  //   );
  // }, [userId]);
  useEffect(() => {
    if (!userId) return;

    api.put(
      `/messages/seen/${userId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    socket.current.emit("seenMessages", {
      sender: userId,
    });
  }, [userId]);

  useEffect(() => {
    const handleSeen = () => {
      console.log("SEEN RECEIVED");

      setMessages((prev) =>
        prev.map((msg) =>
          msg.sender?.toString() === currentUserId
            ? { ...msg, seen: true }
            : msg,
        ),
      );
    };

    socket.current?.on("messagesSeen", handleSeen);

    return () => {
      socket.current?.off("messagesSeen", handleSeen);
    };
  }, [currentUserId]);

  const fetchMessages = async () => {
    try {
      const res = await api.get(`/messages/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("API response:", res.data); // DEBUG

      setMessages(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
      setMessages([]);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchMessages();
    }
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // const handleSend = () => {
  //   if (!input.trim()) return;

  //   setMessages((prev) => [...prev, { text: input, sender: "me" }]);
  //   setInput("");
  // };

  const handleSend = async () => {
    if (!input.trim()) return;

    try {
      const res = await api.post(
        "/messages/send",
        {
          receiver: userId,
          text: input,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      // UI update
      setMessages((prev) => [...prev, res.data]);
      socket.current.emit("sendMessage", {
        sender: currentUserId,
        receiver: userId,
        text: input,
      });
      setInput("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      {" "}
      {/* HEADER */}
      <div className="p-4 border-b font-semibold bg-white">
        <div className="px-3 sm:px-4 py-3 border-b flex items-center gap-2 sm:gap-3 bg-white">
          {/* Avatar */}
          <div className="relative">
            <img
              src={selectedUser?.img || "https://i.pravatar.cc/100"}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
            />

            {onlineUsers.includes(userId) && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            )}
          </div>

          {/* Name */}
          {/* Name */}
          <div>
            <p className="font-semibold text-sm sm:text-base">
              {" "}
              {selectedUser?.name || "User"}
            </p>
            <p className="text-[10px] sm:text-xs text-gray-500">
              {" "}
              {typingUser
                ? "Typing..."
                : onlineUsers.includes(userId)
                  ? "Active now"
                  : "Offline"}
            </p>
          </div>
        </div>
      </div>
      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-2 sm:px-4 py-3 space-y-2 bg-gray-50">
        {" "}
        {messages.map((msg) => (
          <div key={msg._id} className="flex flex-col">
            {/* MESSAGE BUBBLE */}
            <div
              className={`max-w-[75%] sm:max-w-xs px-3 py-2 rounded-lg text-sm
        ${
          msg.sender?.toString() === currentUserId
            ? "ml-auto bg-blue-600 text-white"
            : "bg-white border"
        }`}
            >
              {msg.text}
            </div>

            {/* SEEN STATUS (sirf apne messages ke liye) */}
            {msg.sender?.toString() === currentUserId && (
              <span className="text-[9px] sm:text-[10px] text-gray-400 ml-auto mr-1">
                {msg.seen ? "✔✔ Seen" : "✔ Sent"}
              </span>
            )}
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>
      {/* INPUT */}
      <div className="px-2 py-2 border-t flex gap-1 bg-white items-center w-full max-w-full overflow-hidden">
        {" "}
        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);

            socket.current.emit("typing", {
              sender: currentUserId,
              receiver: userId,
            });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault(); // enter → send
              handleSend();
            }
          }}
          rows={1}
          className="flex-1 min-w-0 w-0 resize-none border rounded-full px-3 py-2 text-sm outline-none"
          placeholder="Write your message..."
        />
        <button
          onClick={handleSend}
          className="shrink-0 w-9 h-9 flex items-center justify-center bg-blue-600 text-white rounded-full"
        >
          {/* <span className="hidden sm:inline">Send</span> */}
          {/* <span className="sm:hidden">➤</span> */}➤
        </button>
      </div>
    </div>
  );
};

export default MessagePage;
