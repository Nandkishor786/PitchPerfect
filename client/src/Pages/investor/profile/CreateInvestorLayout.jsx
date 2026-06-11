import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, User2, Eye } from "lucide-react";

const StepLink = ({ to, end, icon, label, step }) => {
  const IconComponent = icon;

  return (
    <NavLink end={end} to={to}>
      {({ isActive }) => (
<div className="flex items-center gap-3 cursor-pointer min-w-[160px]">          {/* Step Circle */}
          <div
            className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold
            ${
              isActive
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {step}
          </div>

          {/* Icon + Label */}
<div className="flex items-center gap-1 text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">            
  <IconComponent className="w-4 h-4" />
            {label}
          </div>
        </div>
      )}
    </NavLink>
  );
};

const CreateInvestorLayout = () => {
  return (
    <div className="space-y-6">
      {/* TOP STEP BAR */}
     <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6">
  <div className="overflow-x-auto">
    <div className="flex items-center gap-6 flex-nowrap pb-2">
          {/* STEP 1 */}
          <StepLink
            end
            to="."
            icon={LayoutDashboard}
            label="Overview"
            step={1}
          />

          {/* CONNECTOR */}
<div className="hidden sm:block flex-1 h-px bg-gray-300" />
          {/* STEP 2 */}
          <StepLink to="profile" icon={User2} label="Profile" step={2} />

          {/* CONNECTOR */}
          <div className="flex-1 h-px bg-gray-300" />

          {/* STEP 3 */}
          <StepLink
            to="investor-card"
            icon={Eye}
            label="Public Card"
            step={3}
          />
        </div>
      </div>  
      </div>

      {/* CONTENT */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default CreateInvestorLayout;
