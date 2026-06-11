import { Eye, Heart, Send } from "lucide-react";
import ActivityItem from "./ActivityItem";
import assets from "../../assets/assets";
import { useState } from "react";

const ICON_MAP = {
  VIEW: {
    icon: Eye,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  WISHLIST: {
    icon: Heart,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
  },
  PITCH: {
    icon: Send,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
};

const RecentActivity = ({ activities = [], role = "investor" }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleActivities = showAll ? activities : activities.slice(0, 3);

  //  Dynamic title
  const title =
    role === "founder" ? "Recent Investor Activity" : "Your Activity";

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>

      <div className="border-b border-gray-200 my-4"></div>

      {/* EMPTY STATE */}
      {activities.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <img
            src={assets.empty}
            alt="No activity"
            className="w-56 opacity-80"
          />
          <p className="text-gray-500 mt-4">No recent activity yet</p>
        </div>
      ) : (
        <>
          {/* ACTIVITY LIST */}
          {visibleActivities.map((activity) => {
            const config = ICON_MAP[activity.type] || {};

            return (
              <ActivityItem
                key={activity._id}
                icon={config.icon}
                iconBg={config.iconBg}
                iconColor={config.iconColor}
                title={activity.message}
                time={new Date(activity.createdAt).toLocaleString()}
              />
            );
          })}

          {/* VIEW ALL BUTTON */}
          {activities.length > 3 && (
            <div className="text-center mt-4">
              <button
                onClick={() => setShowAll(!showAll)}
                className="text-indigo-600 font-medium hover:underline"
              >
                {showAll ? "Show Less" : "View All"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RecentActivity;
