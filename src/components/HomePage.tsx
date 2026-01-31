import React, { useState } from "react";
import Navbar from "../shareable/Navbar";
import DataSources from "../components/DataSources/DataSources";


const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <p>This is Home tab content.</p>;
      case "data-sources":
        return <DataSources />;
      case "entities":
        return <p>This is Entities content.</p>;
      case "data":
        return <p>This is Data content.</p>;
      case "scheduled-jobs":
        return <p>This is Scheduled Jobs content.</p>;
      default:
        return null;
    }
  };

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="container-fluid mt-0 p-1">
        <div className="tab-content">{renderContent()}</div>
      </div>
    </>
  );
};

export default HomePage;
