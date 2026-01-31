import React from "react";
import type { DataSource } from "./types";
// import "../../assets/components-css/DataSources.css";
import { FaRegCopy } from "react-icons/fa";
import { maskApiKey } from "../../common/mask-api-key";
const handleCopy = (text: string) => {
  navigator.clipboard.writeText(text);
};

interface Props {
  data: DataSource[];
  onAdd: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const DataSourcesTable: React.FC<Props> = ({ data, onAdd, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto ontainer">
  <table className="w-full border-collapse text-[14px]">
    <thead>
      <tr className="bg-[#f7f9fb] font-semibold text-[#333]">
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]">Name</th>
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]">Status</th>
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]">Message</th>
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]">API Key</th>
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]">Engine Key</th>
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]">Last Updated</th>
        <th className="px-[18px] py-[18px] text-left border-b border-[#e4e4e7] font-['Inter',sans-serif]"></th>
      </tr>
    </thead>
    <tbody>
      {data.map((source) => (
        <tr key={source.id} className="border-t border-[#e4e4e7] last:border-b ">
          <td className="px-[12px] py-[16px] text-[#2c2c2c] w-[220px]">
            <strong className="font-['Inter',sans-serif]">{source.name}</strong>
            <div className="text-[#6c757d] text-[12px] font-['Inter',sans-serif]">{source.url}</div>
          </td>
          <td className="px-[12px] py-[16px]">
            <span
              className={`px-[12px] py-[5px] text-[12px] rounded-full font-medium inline-block ${
                source.status.toLowerCase() === 'active'
                  ? 'bg-[#e7f3ed] text-[#198754]'
                  : source.status.toLowerCase() === 'disabled'
                  ? 'bg-[#e2e3e5] text-[#6c757d]'
                  : 'bg-[#f8d7da] text-[#dc3545]'
              }`}
            >
              {source.status}
            </span>
          </td>
          <td className="px-[12px] py-[16px] font-['Inter',sans-serif]">{source.message}</td>
          <td className="px-[12px] py-[16px] flex items-center font-['Inter',sans-serif]">
            {source.apiKey}
            <FaRegCopy
              className="ml-[6px] text-[#888] cursor-pointer hover:text-black"
              onClick={() => handleCopy(source.apiKey)}
            />
          </td>
          <td className="px-[12px] py-[16px] flex items-center font-['Inter',sans-serif]">
            {source.engineApiKey}
            <FaRegCopy
              className="ml-[6px] text-[#888] cursor-pointer hover:text-black"
               onClick={() => handleCopy(source.engineApiKey)}
            />
          </td>
          <td className="px-[12px] py-[16px] font-['Inter',sans-serif]">{source.updatedAt}</td>
          <td className="px-[12px] py-[16px]">
  <div className="relative inline-block">
    <button 
      className="text-[13px] cursor-pointer rounded-full bg-white border border-[#3758f9] px-[20px] py-[5px] text-[#3758f9] hover:bg-[#3758f9] hover:text-[#fff] transition mr-2"
      onClick={() => onEdit ? onEdit(source.id) : undefined}
    >
      Edit
    </button>
    
    <div className="relative inline-block">
      <button 
        className="btn btn-sm btn-light text-[13px] cursor-pointer rounded-full bg-white border border-[#3758f9] px-3 py-[5px] text-[#3758f9] hover:bg-[#3758f9] hover:text-[#fff] transition" 
        type="button" 
        id={`dropdownMenuButton-${source.id}`}
        onClick={(e) => {
          e.stopPropagation();
          document.getElementById(`dropdownMenu-${source.id}`)?.classList.toggle('hidden');
        }}
      >
        &#x22EE;
      </button>
      
      <ul 
        id={`dropdownMenu-${source.id}`}
        className="hidden absolute right-0 z-10 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200"
      >
        <li>
          <button 
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(source.id);
              document.getElementById(`dropdownMenu-${source.id}`)?.classList.add('hidden');
            }}
          >
            Edit
          </button>
        </li>
        <li>
          <button 
            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(source.id);
              document.getElementById(`dropdownMenu-${source.id}`)?.classList.add('hidden');
            }}
          >
            Delete
          </button>
        </li>
      </ul>
    </div>
  </div>
</td>
        </tr>
      ))}
    </tbody>
  </table>

  <div className="text-right mt-[20px]">
    <button
      className="text-[13px] cursor-pointer rounded-full bg-white border border-[#3758f9] px-[20px] py-[5px] text-[#3758f9] mr-[22px] hover:bg-[#3758f9] hover:text-[#fff] transition"
      onClick={onAdd}
    >
      Add
    </button>
  </div>
</div>

  );
};

export default DataSourcesTable;
    // <div className="table-responsive">
    //   <table className="table data-table">
    //     <thead>
    //       <tr>
    //         <th>Name</th>
    //         <th>Status</th>
    //         <th>Message</th>
    //         <th>API Key</th>
    //         <th>Engine Key</th>
    //         <th>Updated At</th>
    //         <th>&nbsp;</th>
    //       </tr>
    //     </thead>
    //     <tbody>
    //       {data.map((source) => (
    //         <tr key={source.id}>
    //           <td className="text-nowrap">
    //             <strong>{source.name}</strong>
    //             <div className="source-url">{source.url}</div>
    //           </td>
    //           <td className="text-nowrap">
    //             <span className={`status-pill ${source.status.toLowerCase()}`}>
    //               {source.status}
    //             </span>
    //           </td>
    //           <td className="text-nowrap">{source.message}</td>
    //           <td className="text-nowrap">
    //             {maskApiKey(source.apiKey)}
    //             <FaRegCopy
    //               className="copy-icon"
    //               onClick={() => handleCopy(source.apiKey)}
    //             />
    //           </td>
    //           <td className="text-nowrap">
    //             {maskApiKey(source.engineApiKey)}
    //             <FaRegCopy
    //               className="copy-icon"
    //               onClick={() => handleCopy(source.engineApiKey)}
    //             />
    //           </td>
    //           <td className="text-nowrap">{source.updatedAt}</td>
    //           <td>
    //             <div className="dropdown">
    //               <button
    //                 className="btn btn-sm btn-light"
    //                 type="button"
    //                 id={`dropdownMenuButton-${source.id}`}
    //                 data-bs-toggle="dropdown"
    //                 aria-expanded="false"
    //               >
    //                 &#x22EE; {/* Unicode for vertical ellipsis */}
    //               </button>
    //               <ul className="dropdown-menu" aria-labelledby={`dropdownMenuButton-${source.id}`}>
    //                 <li>
    //                   <button className="dropdown-item" onClick={() => onEdit ? onEdit(source.id) : undefined}>
    //                     Edit
    //                   </button>
    //                 </li>
    //                 <li>
    //                   <button className="dropdown-item text-danger" onClick={() => onDelete ? onDelete(source.id) : undefined}>
    //                     Delete
    //                   </button>
    //                 </li>
    //               </ul>
    //             </div>
    //           </td>
    //         </tr>
    //       ))}
    //     </tbody>
    //   </table>

    //   <div className="text-end mt-2">
    //     <button
    //       className="btn btn-outline-primary add-btn"
    //       onClick={onAdd}
    //     >
    //       Add
    //     </button>
    //   </div>
    // </div>