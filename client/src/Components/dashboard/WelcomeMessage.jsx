import { Rocket, Handshake, MapPin, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const WelcomeMessage = ({ name, role, location }) => {
  const navigate = useNavigate();
  const config = {
    founder: {
      title: "Welcome back",
      subtitle: "Track investor interest and grow your startup faster.",
      icon: Handshake,
      iconColor: "text-green-600",
      location: "Indore",

      statusLabel: "Where are you in your startup journey?",
      statusOptions: [
        "Just exploring",
        "Building MVP",
        "Raising funds",
        "Ready to pitch",
      ],

      defaultStatus: "Ready to pitch",

      viewRoute: "/founder/create-startup/profile",
      editRoute: "/founder/create-startup/profile",
    },

    investor: {
      title: "Welcome back",
      subtitle: "Discover startups that match your investment goals.",
      icon: Handshake,
      iconColor: "text-green-600",
      location: "India",

      statusLabel: "What is your investment status?",
      statusOptions: [
        "Exploring opportunities",
        "Actively investing",
        "Open to connections",
      ],
      defaultStatus: "Actively investing",
      viewRoute: "/investor/create-investor/profile",
      editRoute: "/investor/create-investor/profile",
    },
  };

  const current = config[role] || config.founder;
  const Icon = current.icon;
  const [status, setStatus] = useState(current.defaultStatus);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow mb-4 sm:mb-6">
      {/* ================= TOP ================= */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        {/* LEFT */}
        <div className="flex gap-3 sm:gap-4 items-start">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-200 flex items-center justify-center">
            <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${current.iconColor}`} />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 capitalize">
              {name}
            </h1>

            <div className="flex items-center gap-1 text-gray-500 text-xs sm:text-sm mt-1">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{location || "Location not set"}</span>{" "}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-wrap gap-3 text-sm">
          <button
            onClick={() => navigate(current.viewRoute)}
            className="text-blue-600 hover:underline"
          >
            View your public profile
          </button>

          <button
            onClick={() => navigate(current.editRoute)}
            className="text-gray-600 hover:underline"
          >
            Edit
          </button>
        </div>
      </div>

      {/* ================= STATUS ================= */}
      <div className="mt-4 sm:mt-6">
        <h2 className="font-semibold text-gray-900 text-sm sm:text-base">
          {current.statusLabel}
        </h2>

        <p className="text-gray-500 text-xs sm:text-sm mt-1">
          Keep your status updated to improve visibility.
        </p>

        {/* Dropdown (basic) */}
        <div className="mt-3 inline-flex items-center gap-2 border px-3 sm:px-4 py-2 rounded-lg cursor-pointer text-sm">
          <span className="text-green-600">●</span>
          <span>{status}</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;
