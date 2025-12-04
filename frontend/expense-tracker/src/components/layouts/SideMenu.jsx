import React, { useContext } from "react";
import { SIDE_MENU_DATA } from "../../utils/data"; 
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { LuLogOut } from "react-icons/lu";

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  // --- FIX 1: Corrected typo 'handel' to 'handle' ---
  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  const handleClick = (route) => {
    // --- FIX 2: This must call the corrected function name ---
    if (route === "logout") {
      handleLogout(); 
      return;
    }
    navigate(route);
  };

  return (
    <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 p-5 top-[61px] z-20 flex flex-col justify-between">
      <div>
        {/* Profile Section */}
        <div className="flex flex-col items-center justify-center mt-3 mb-7">
          {/* --- FIX 3: Flipped the logic. Show image if it EXISTS (!) --- */}
          {user?.profileImageUrl ? (
            <img
              src={user?.profileImageUrl}
              alt="Profile Image"
              className="w-20 h-20 bg-slate-400 rounded-full object-cover"
            />
          ) : (
            // Placeholder avatar
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-200 text-2xl font-semibold text-gray-600">
              {user?.fullName ? user.fullName[0].toUpperCase() : "U"}
            </div>
          )}
          <h5 className="text-gray-950 font-medium leading-6 mt-3 text-center">
            {user?.fullName || ""}
          </h5>
        </div>

        {/* Navigation Links */}
        <nav>
          {SIDE_MENU_DATA.map((item, index) => (
            <button
              key={`menu_${index}`}
              className={`w-full flex items-center gap-4 text-left text-[15px] ${
                activeMenu === item.label
                  ? "text-white bg-primary"
                  : "text-gray-700 hover:bg-gray-100"
              } py-3 px-6 rounded-lg mb-3`}
              onClick={() => handleClick(item.path)}
            >
              <item.icon className="text-xl" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Logout Button */}
      <div>
        <button
          className="w-full flex items-center gap-4 text-left text-[15px] text-red-600 py-3 px-6 rounded-lg mb-3 hover:bg-red-50"
          onClick={handleLogout} // Calls the correct function
        >
          <LuLogOut className="text-xl" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default SideMenu;