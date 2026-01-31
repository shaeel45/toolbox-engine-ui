import React, { useState } from "react";
import type { DataSource } from "./types";
// import "../../assets/components-css/AddDataSourceForm.css";
import { toolboxEngineAPI } from "../../common/toolbox-engine.api";
import Alert from "../common/alert";
import axios from "axios";

interface Props {
  dataSource?: DataSource | null;
  onAdd: (ds: DataSource) => void;
  onCancel: () => void;
}

const DataSourceForm: React.FC<Props> = ({ dataSource, onAdd, onCancel }) => {
  const [name, setName] = useState(dataSource ? dataSource.name : "");
  const [url, setUrl] = useState(dataSource ? dataSource.url : "");
  const [show, setShow] = useState(false);
  const [alertType, setAlertType] = useState<"success" | "danger">("success");
  const [alertMessage, setAlertMessage] = useState("Initial message");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await toolboxEngineAPI.post("/api/data_sources", {
        name,
        url
      });
      showAlert("success", "Data source added successfully!");
      onAdd(response.data);
    } catch (error: any) {
      if ( axios.isAxiosError(error) && error.response) {
        showAlert("danger", "Error: " + error.response.data.message);
      } else { 
        showAlert("danger", "Error: " + error.message);
      }
      setAlertType("danger");
    }
  };

  const showAlert = (type: "success" | "danger", message: string) => {
    setAlertType(type);
    setAlertMessage(message);
    setShow(true);
  };

  return (
    <>
     <form
  className="bg-white p-[20px] border border-green-500 rounded-[8px] w-full max-w-[750px] font-sans"
  onSubmit={handleSubmit}
>
  <div className="flex items-center justify-between mb-[20px]">
    <h5 className="font-semibold mb-[20px] text-[#1f1f1f]">
      {dataSource ? "Edit data source" : "Add a new data source"}
    </h5>
    <button
      type="button"
      className="bg-transparent border-none text-[24px] leading-none cursor-pointer text-gray-800 hover:text-red-500 p-[0px]"
      onClick={onCancel}
    >
      &times;
    </button>
  </div>

  {/* Data source name */}
  <div className="flex items-start gap-[16px] mb-[16px]">
    <input
      type="text"
      placeholder="Data source name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="flex-1 px-[14px] py-[10px] text-[14px] border border-gray-300 rounded-[8px] outline-none focus:border-blue-500"
    />
    <div className="bg-gray-100 text-gray-600 text-[12px] px-[14px] py-[10px] rounded-[8px] flex-1 leading-[16px]">
      Data source name should be unique
    </div>
  </div>

  {/* URL */}
  <div className="flex items-start gap-[16px] mb-[16px]">
    <input
      type="url"
      placeholder="URL"
      value={url}
      onChange={(e) => setUrl(e.target.value)}
      className="flex-1 px-[14px] py-[10px] text-[14px] border border-gray-300 rounded-[8px] outline-none focus:border-blue-500"
    />
    <div className="bg-gray-100 text-gray-600 text-[12px] px-[14px] py-[10px] rounded-[8px] flex-1 leading-[16px]">
      The URL to access the data source
    </div>
  </div>

  <button
    type="submit"
    className="bg-blue-600 text-white text-[14px] px-[16px] py-[10px] rounded-[6px] hover:bg-blue-700 mt-[12px]"
  >
    Add Data Source
  </button>
</form>


      {show && (
        <Alert
          type={alertType}
          message={alertMessage}
          onClose={() => setShow(false)}
        />
      )}
    </>
  );
};

export default DataSourceForm;
