import { motion } from "framer-motion";
import { Check, HeartOff, Heart, AlertTriangle, Eye, EyeOff } from "lucide-react";

const AuthToast = ({ message, type, duration = 4000 }) => {
  // 🔥 ICON MAP
  console.log("TYPE:", type);
  const iconMap = {
    success: <Check className="w-5 h-5 text-white" />,
    error: <AlertTriangle className="w-5 h-5 text-white" />,
    "wishlist-add": <Heart className="w-5 h-5 text-white" />,
    "wishlist-remove": <HeartOff className="w-5 h-5 text-white" />,
     "make-public": <Eye className="w-5 h-5 text-white" />,
  "make-draft": <EyeOff className="w-5 h-5 text-white" />,
  };

  const iconToShow = iconMap[type] || iconMap.success;
  // BACKGROUND COLOR LOGIC
  const isDanger = type === "error" || type === "wishlist-remove";
  
  return (
    <div
      className="
        relative overflow-hidden
        min-w-[280px]
        rounded-xl
        border border-white/10
        bg-white text-gray-800
        px-4 py-3 
        shadow-2xl
      "
    >
      {/* Content */}
      <div className="flex items-center gap-3">
        {/* ICON */}
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full ${
            isDanger ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {iconToShow}
        </div>

        {/* MESSAGE */}
        <span className="text-sm font-medium leading-snug">{message}</span>
      </div>

      {/* Progress Bar */}
      <motion.div
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: duration / 1000, ease: "linear" }}
        className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r ${
          isDanger ? "from-red-400 to-red-600" : "from-green-400 to-green-600"
        }`}
      />
    </div>
  );
};

export default AuthToast;
