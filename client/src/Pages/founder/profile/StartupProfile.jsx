import { X, BadgeCheck, Building2 } from "lucide-react";
import { useEffect, useState } from "react";
import {
  getConnectionStatus,
  sendConnectionRequest,
} from "../../../services/connection";
import { showToast } from "../../../utils/showToast";
import { useNavigate } from "react-router-dom";

/* ================= HELPERS ================= */

const Section = ({ title, children }) => (
  <section className="space-y-4">
    <h2 className="text-xs sm:text-sm text-center font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-1">
      {title}
    </h2>
    <div className="space-y-4">{children}</div>
  </section>
);

const Field = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-sm font-semibold text-gray-800">{label}</p>
    <p className="text-base text-gray-700 leading-relaxed">
      {value || "Not disclosed"}
    </p>
  </div>
);

const ChipGroup = ({ title, chips = [] }) => {
  if (!chips.length) return null;

  return (
    <div>
      <p className="text-sm font-semibold text-gray-800 mb-2">{title}</p>
      <div className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <span
            key={c}
            className="px-3 py-1 text-xs sm:text-sm rounded-full bg-gray-100 text-gray-700 border hover:bg-gray-200 transition"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ================= MAIN ================= */

const StartupProfile = ({ profileData = {}, onClose, embedded = false }) => {
  const navigate = useNavigate();
  const [connection, setConnection] = useState(null);
  const [loading, setLoading] = useState(true);

  const data = profileData;
  // console.log(data);
  // console.log("Founder ID:", data.founderId);

  //connections
  const userId = data?.founderId;

  useEffect(() => {
    if (!userId) return;

    let isMounted = true;

    const fetchStatus = async () => {
      try {
        const res = await getConnectionStatus(userId);

        if (isMounted) {
          setConnection(res?.data || null);
        }
      } catch {
        if (isMounted) {
          setConnection(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchStatus();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  // ========== HANDLERS =================

  // // 1️ Request to Connect
  // const handleRequestConnect = () => {
  //   alert("Request to Connect (Startup): feature coming soon");
  //   // future:
  //   // open modal
  //   // send request with doc
  // };

  /////backend....
  const handleRequestConnect = async () => {
    try {
      const res = await sendConnectionRequest({
        receiverId: data.founderId, // 🔥 FIXED
        receiverRole: "founder",
      });

      setConnection(res.data);

      showToast({
        message: "Request sent",
        type: "success",
      });
    } catch (err) {
      console.error(err);
      showToast({
        message: "Failed to send request",
        type: "error",
      });
    }
  };

  // 2️ Visit Website
  const handleVisitWebsite = () => {
    alert(" Visit Website (Startup): feature coming soon");
    // future:
    // window.open(data.website, "_blank", "noopener,noreferrer");
  };

  // 3️ Share Profile
  const handleShareProfile = () => {
    alert(" Share Startup Profile: feature coming soon");
    // future:
    // copy link / share api
  };

  //main content layout
  const content = (
    <div className="flex-1 w-full overflow-y-auto">
      {/*========= HEADER ============= */}
      <div className="relative border-b px-4 py-5 sm:px-6 sm:py-8 lg:px-12 lg:py-10 bg-gradient-to-b from-indigo-50/60 to-white">
        {/* CLOSE */}
        {!embedded && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 z-10"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        )}

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-10">
          {/* LEFT */}
          <div className="flex gap-4 sm:gap-6">
            <div
              className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 
rounded-2xl bg-indigo-600 grid place-items-center 
text-white text-lg sm:text-xl md:text-2xl lg:text-3xl 
font-semibold leading-none shadow-lg"
            >
              {data?.name?.trim()?.[0]?.toUpperCase() || "S"}
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight">
                {data.name}
              </h1>
              <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
                {data.tagline}
              </p>

              <div className="mt-3 sm:mt-4 flex flex-wrap gap-2 sm:gap-3">
                <span className="bg-indigo-100 text-indigo-700 text-sm px-4 py-1.5 rounded-full">
                  {data.productStage}
                </span>
                <span className="bg-gray-100 text-gray-700 text-sm px-4 py-1.5 rounded-full">
                  Founded {data.foundingYear}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT – REQUEST CTA */}
          <div className="mt-4 lg:mt-6 w-full lg:w-auto">
            {!loading && !connection && (
              <button
                onClick={handleRequestConnect}
                className="w-full lg:w-auto px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-teal-600 text-white text-sm sm:text-base font-medium shadow hover:bg-teal-700 transition"
              >
                Connect
              </button>
            )}

            {connection?.status === "pending" && (
              <button className="w-full lg:w-auto px-6 py-3 rounded-full bg-gray-400 text-white cursor-not-allowed">
                Requested
              </button>
            )}

            {connection?.status === "accepted" && (
              <button
                onClick={() =>
                  navigate(`/founder/messages/${data.founderId}`, {
                    state: {
                      name: data.name,
                      img: data.profilePic,
                    },
                  })
                }
                className="w-full lg:w-auto px-6 py-3 rounded-full bg-green-600 text-white"
              >
                Message
              </button>
            )}

            {connection?.status === "rejected" && (
              <button
                onClick={handleRequestConnect}
                className="w-full lg:w-auto px-6 py-3 rounded-full bg-yellow-500 text-white"
              >
                Connect Again
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ================= BODY ================= */}
      <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 space-y-6 sm:space-y-8">
        <Section title="Startup Overview">
          <Field label="Summary" value={data.summary} />
        </Section>

        <Section title="Business Details">
          <Field label="Problem Statement" value={data.problemStatement} />
          <Field label="Solution" value={data.solution} />
          <Field label="Business Model" value={data.businessModel} />
        </Section>

        <Section title="Market & Focus">
          <ChipGroup title="Sectors" chips={data.sector || []} />
          <ChipGroup title="Industries" chips={data.industry || []} />
        </Section>

        <Section title="Location">
          <Field
            label="City / Region"
            value={`${data.location?.city}, ${data.location?.region}`}
          />
          <Field label="Country" value={data.location?.country} />
        </Section>

        <Section title="Founders">
          {data.founders?.map((f, idx) => (
            <div
              key={idx}
              className="border rounded-lg p-3 sm:p-4 bg-gray-50 space-y-1 shadow-sm"
            >
              <p className="font-medium text-gray-900">{f.name}</p>
              <p className="text-sm text-gray-600">{f.role}</p>
              <p className="text-sm text-gray-500">{f.background}</p>
            </div>
          ))}
        </Section>

        <Section title="Traction">
          <Field label="Revenue" value={data.traction?.revenue} />
          <Field label="Users / Clients" value={data.traction?.users} />
          <Field label="Growth" value={data.traction?.growth} />
        </Section>

        <Section title="Funding">
          <Field label="Raised Till Now" value={data.funding?.raisedTillNow} />
          <Field label="Current Round" value={data.funding?.currentRound} />
          <Field
            label="Funding Ask"
            value={`${data.funding?.ask?.min} – ${data.funding?.ask?.max}`}
          />
          <Field label="Use of Funds" value={data.funding?.ask?.useOfFunds} />
        </Section>
        <div className="border-t px-4 sm:px-8 lg:px-10 py-4 sm:py-6 bg-white">
          <div className="flex flex-col sm:flex-row justify-end items-stretch sm:items-center gap-2 sm:gap-4">
            {data.website && (
              <button
                onClick={handleVisitWebsite}
                className=" w-full sm:w-auto px-5 py-2 rounded-full text-sm sm:text-base
                   border border-teal-500
                   text-teal-700
                   hover:bg-teal-50
                   font-medium transition"
              >
                Visit Website
              </button>
            )}

            <button
              onClick={handleShareProfile}
              className="w-full lg:w-auto px-3 py-3 sm:px-6 sm:py-3 rounded-full bg-teal-600 text-white text-sm sm:text-base font-medium shadow hover:bg-teal-700 transition"
            >
              Share Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  /* ======= WRAPPERS - for founder side====== */
  if (embedded) {
    return <div className="bg-white rounded-2xl">{content}</div>;
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-5xl h-[100vh] sm:h-[90vh] rounded-none sm:rounded-2xl shadow-xl flex flex-col"
      >
        {content}
      </div>
    </div>
  );
};

export default StartupProfile;
