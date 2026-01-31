import React, { useEffect, useState } from "react";
import DataSourcesTable from "./DataSourcesTable";
import type { DataSource } from "./types";
import { toolboxEngineAPI } from "../../common/toolbox-engine.api";
import DataSourceForm from "./DataSourceForm";

const DataSources: React.FC = () => {
  const [dataSources, setDataSources] = useState<DataSource[]>([]);
  const [selectedDataSource, setSelectedDataSource] = useState<DataSource | null>(null);

  const [showForm, setShowForm] = useState(false);

  const handleAdd = (newDataSource: DataSource) => {
    setDataSources((prev) => [...prev, newDataSource]);
    setShowForm(false);
  };

  const handleEdit = (id: string) => {
    const dataSource = dataSources.find((ds) => ds.id === id);
    if (dataSource) {
      setSelectedDataSource(dataSource);
      setShowForm(true);
    }
  };

  const handleDelete = (id: string) => {
    setDataSources((prev) => prev.filter((ds) => ds.id !== id));
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedDataSource(null);
  };

  useEffect(() => {
    const fetchDataSources = async () => {
      try {
        const response = await toolboxEngineAPI.get("/api/data_sources");
        setDataSources(response.data);
      } catch (error) {
        console.error("Error fetching data sources:", error);
      }
    };

    fetchDataSources();
  }, []);

  return (
    <div className="p-0">
      {!showForm ? (
        <DataSourcesTable data={dataSources} onAdd={() => setShowForm(true)} onEdit={handleEdit} onDelete={handleDelete}/>
      ) : (
        <DataSourceForm dataSource={selectedDataSource} onAdd={handleAdd} onCancel={handleCancel} />
      )}

    </div>
  );
};

export default DataSources;
