import { useEffect, useState } from "react";
import StatCard from "../../Components/StatCard";
import { Eye, Send, Heart, TrendingUp } from "lucide-react";
import RecentActivity from "../../Components/dashboard/RecentActivity";
import { useNavigate } from "react-router-dom";
import DashboardCTA from "../../Components/dashboard/DashboardCTA";
import WelcomeMessage from "../../Components/dashboard/WelcomeMessage";
import api from "../../services/api";
import assets from "../../assets/assets";

const FounderDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feed, setFeed] = useState([]);
  const [location, setLocation] = useState("");

  const name = JSON.parse(localStorage.getItem("user"))?.name || "there";

  //fetch location from prifles data

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/startup-profiles/me");

        const loc = res.data?.location;

        if (loc) {
          setLocation(`${loc.city}, ${loc.region}`);
        }
      } catch (err) {
        console.error("Failed to fetch profile", err);
      }
    };

    fetchProfile();
  }, []);

  /* ========= FETCH STATS ================= */
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/activities/founder/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load founder stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  /* ================= FETCH ACTIVITY ================= */
  useEffect(() => {
    api
      .get("/activities/founder/feed")
      .then((res) => setFeed(res.data || []))
      .catch((err) => console.error("Failed to load activity feed", err));
  }, []);

  return (
    <div className="space-y-4 md:space-y-6 px-2 sm:px-4 md:px-6">
      {/* ================= 1. WELCOME ================= */}
      <WelcomeMessage name={name} role="founder" location={location} />
      {/* ============ 2. STATS ======== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {loading || !stats ? (
          <p className="text-gray-400">Loading...</p>
        ) : (
          <>
            <StatCard
              title="Profile Views"
              value={stats.profileViews.value}
              change={stats.profileViews.change}
              icon={Eye}
            />

            <StatCard
              title="Pitches Sent"
              value={stats.pitchesSent.value}
              change={stats.pitchesSent.change}
              icon={Send}
            />

            <StatCard
              title="Interested Investors"
              value={stats.interestedInvestors.value}
              change={stats.interestedInvestors.change}
              icon={Heart}
            />

            <StatCard
              title="Response Rate"
              value={`${stats.responseRate.value}%`}
              change={stats.responseRate.change}
              icon={TrendingUp}
            />
          </>
        )}
      </div>

      {/* === 3. RECOMMENDED INVESTORS ======= */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
          <h2 className="text-base sm:text-lg font-semibold">
            Recommended Investors
          </h2>
          <button
            onClick={() => navigate("/founder/preferences")}
            className="text-blue-500 text-sm"
          >
            Change Preferences
          </button>
        </div>

        {/* EMPTY STATE */}
        <div className="text-center py-8 sm:py-10">
          {/* SVG IMAGE */}
          <img
            src={assets.empty}
            alt="No data"
            className="w-40 sm:w-56 md:w-64 mx-auto opacity-80"
          />

          {/* TEXT */}
          <p className="text-gray-500 mt-4 text-sm sm:text-base">
            No investor recommendations yet
          </p>

          {/* BUTTON */}
          <button
            onClick={() => navigate("/founder/discover")}
            className="mt-4 w-full sm:w-auto bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Discover Investors
          </button>
        </div>
      </div>

      {/* ======= 4. RECENT ACTIVITY ==== */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow">
        <RecentActivity activities={feed} role="founder" />{" "}
      </div>

      {/* ===== 5. FOLLOWED INVESTORS ======== */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow">
        <div className="flex flex-col sm:flex-row justify-between gap-2 mb-4">
          <h2 className="text-base sm:text-lg font-semibold">
            Followed Investors
          </h2>

          <button
            onClick={() => navigate("/founder/discover")}
            className="text-blue-500 text-sm"
          >
            Discover Investors
          </button>
        </div>

        <div className="text-center py-8 sm:py-10">
          <img
            src={assets.empty}
            alt="No data"
            className="w-40 sm:w-56 md:w-64 mx-auto opacity-80"
          />
          <p className="text-gray-500 text-sm sm:text-base">
            You have not followed any investors yet
          </p>

          <button
            onClick={() => navigate("/founder/discover")}
            className="mt-4 w-full sm:w-auto bg-black text-white px-4 py-2 rounded"
          >
            Discover Investors
          </button>
        </div>
      </div>

      {/* ================= 6. CTA ================= */}
      <DashboardCTA
        title="Ready to grow your investor network?"
        description="Discover investors that match your startup's needs and send personalized pitches."
        primaryBtnText="Discover Investors"
        primaryBtnAction={() => navigate("/founder/discover")}
        secondaryBtnText="View Wishlist"
        secondaryBtnAction={() => navigate("/founder/wishlist")}
      />
    </div>
  );
};

export default FounderDashboard;
