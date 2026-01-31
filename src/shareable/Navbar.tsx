import React from "react";

type NavbarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const tabs = [
  { id: "home", label: "Home" },
  { id: "data-sources", label: "Data Sources" },
  { id: "entities", label: "Entities" },
  { id: "data", label: "Data" },
  { id: "scheduled-jobs", label: "Scheduled Jobs" },
];

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="px-4 py-3 font-['Segoe_UI',sans-serif] max-w-fit">
      <div className="text-[24px] font-bold mb-[10px] text-[#222]">
        Toolbox-Engine
      </div>

      <ul className="flex m-0 p-0 list-none" role="tablist">
        {tabs.map((tab, index) => (
          <li key={tab.id} role="presentation" className="m-0">
            <button
              className={`border border-[#ccc] ${
                index !== tabs.length - 1 ? "border-r-0" : ""
              }  rounded-none bg-white text-black px-[20px] py-[10px] font-medium transition-colors duration-200 
              hover:bg-[#f1f1f1] hover:text-[#aaa] hover:border-[#aaa] 
              ${
                activeTab === tab.id
                  ? " text-[#fff] bg-[#2f52ff] text-white border-[#2f52ff] relative z-[1]"
                  : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <button
        className="btn btn-outline-danger ms-3"
        onClick={() => {
          // Your logout logic here
          console.log("Logging out...");
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
