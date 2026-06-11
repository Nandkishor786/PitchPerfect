import { useEffect, useState } from "react";
import { getUserFromStorage } from "../../utils/auth";
import { useNavigate } from "react-router-dom";
import {
  getRequests,
  acceptRequest,
  rejectRequest,
} from "../../services/connection";

const MyNetwork = () => {
  const user = getUserFromStorage();
  const role = user?.role; // founder | investor
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  // const fetchRequests = async () => {
  //   try {
  //     if (role === "founder") {
  //       setRequests([
  //         {
  //           id: 1,
  //           name: "Tejas Soni",
  //           bio: "Investor",
  //           img: "https://i.pravatar.cc/100?img=1",
  //           status: "pending",
  //         },
  //       ]);
  //     } else {
  //       setRequests([
  //         {
  //           id: 3,
  //           name: "Startup ABC",
  //           bio: "Fintech Startup",
  //           img: "https://i.pravatar.cc/100?img=3",
  //           status: "accepted",
  //         },
  //         {
  //           id: 6,
  //           name: "Startup ABC",
  //           bio: "Fintech Startup",
  //           img: "https://i.pravatar.cc/100?img=3",
  //           status: "pending",
  //         },
  //         ]);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching requests:", error);
  //   }
  // };

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await getRequests();
      const formatted = res.data.map((item) => ({
        id: item._id,
        userId: 
          role === "founder"
            ? item.senderId?._id || item.senderId
            : item.receiverId?._id || item.receiverId,
        name:
          role === "founder"
            ? item.senderId?.name || "User"
            : item.receiverId?.name || "User",
        bio: role === "founder" ? item.senderRole : item.receiverRole,

        img: "https://i.pravatar.cc/100",
        status: item.status,
      }));

      setRequests(formatted);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchRequests();
  }, [role]);

  // const handleAccept = (id) => {
  //   setRequests((prev) =>
  //     prev.map((r) => (r.id === id ? { ...r, status: "accepted" } : r)),
  //   );
  // };
  // const handleReject = (id) => {
  //   setRequests((prev) => prev.filter((r) => r.id !== id));
  // };

  const handleAccept = async (id) => {
    try {
      await acceptRequest(id);
      fetchRequests(); // re-sync with backend
      // setRequests((prev) =>
      //   prev.map((r) => (r.id === id ? { ...r, status: "accepted" } : r)),
      // );
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectRequest(id);
      fetchRequests();

      // setRequests((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const visibleRequests =
    role === "investor"
      ? requests.filter((r) => r.status !== "rejected")
      : requests;
  return (
    <div className="p-3 sm:p-6 max-w-4xl mx-auto">
      {" "}
      {/* Header */}
      <h1 className="text-lg sm:text-2xl font-semibold mb-2"> Network</h1>
      <p className="text-gray-500 mb-6">
        {role === "founder"
          ? "Manage incoming connection requests"
          : "Track your sent requests and connections"}
      </p>
      {/* Card */}
      <div className="bg-white border rounded-xl shadow-sm">
        {/* Title */}
        <div className="px-3 sm:px-5 py-3 border-b">
          {" "}
          <h2 className="text-lg font-medium">
            {role === "founder" ? "Invitations" : "Your Requests"} (
            {visibleRequests.length})
          </h2>
        </div>
        {/* List */}

        {loading ? (
          <p className="p-6 text-center text-gray-500">Loading...</p>
        ) : visibleRequests.length === 0 ? (
          <p className="p-6 text-center text-gray-500">No connections yet </p>
        ) : (
          visibleRequests.map((req) => (
            <div
              key={req.userId}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-3 sm:px-5 py-4 gap-3 sm:gap-0 border-b hover:bg-gray-50 transition"
            >
              {/* LEFT */}
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={req.img}
                  alt=""
                  className="w-10 h-10 sm:w-14 sm:h-14 rounded-full"
                />

                <div>
                  <p className="font-medium text-sm sm:text-base">{req.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{req.bio}</p>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex gap-2 justify-end sm:justify-start">
                {" "}
                {/*  FOUNDER */}
                {role === "founder" &&
                  (req.status === "accepted" ? (
                    <button
                      onClick={() =>
                        navigate(`/${role}/messages/${req.userId}`, {
                          state: {
                            name: req.name,
                            img: req.img,
                          },
                        })
                      }
                      className="px-3 sm:px-4 py-1 text-xs sm:text-sm rounded-full text-white bg-green-600"
                    >
                      Message
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => handleReject(req.id)}
                        className="px-4 py-1 text-sm border rounded-full hover:bg-gray-100"
                      >
                        Ignore
                      </button>

                      <button
                        onClick={() => handleAccept(req.id)}
                        className="px-4 py-1 text-sm bg-blue-600 text-white rounded-full"
                      >
                        Accept
                      </button>
                    </>
                  ))}
                {/* 💼 INVESTOR */}
                {role === "investor" &&
                  (req.status === "accepted" ? (
                    <button
                      onClick={() =>
                        navigate(`/${role}/messages/${req.userId}`, {
                          state: {
                            name: req.name,
                            img: req.img,
                          },
                        })
                      }
                      className="px-4 py-1 text-sm bg-green-600 text-white rounded-full"
                    >
                      Message
                    </button>
                  ) : (
                    <span className="text-sm text-gray-500">Pending</span>
                  ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyNetwork;
