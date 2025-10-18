import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Report() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchReports = async () => {
    try {
      const res = await api.get("/fir");
      setReports(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching FIRs", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this FIR?")) {
      try {
        await api.delete(`/fir/${id}`);
        fetchReports();
      } catch (err) {
        alert("Error deleting FIR");
      }
    }
  };

  const handleExport = () => {
    if (filteredReports.length === 0) return;
    const worksheet = XLSX.utils.json_to_sheet(filteredReports);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "FIRs");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "FIR_Report.xlsx");
  };

  const filteredReports = reports.filter(report =>
    Object.values(report).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  if (loading) {
    return (
      <div className="report-container">
        <div className="loading">Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="report-container">
      <div className="report-header">
        <div className="header-content">
          <h1>FIR Reports Dashboard</h1>
          <p>Manage and view all FIR records</p>
        </div>
        
        <div className="header-actions">
          <button onClick={() => navigate("/home")} className="btn-secondary">
            ← Dashboard
          </button>
          <button onClick={() => navigate("/fir-form")} className="btn-primary">
            + New FIR
          </button>
          <button 
            onClick={handleExport} 
            className="btn-secondary"
            disabled={filteredReports.length === 0}
          >
            📊 Export Excel
          </button>
        </div>
      </div>

      <div className="report-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search FIRs by any field..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="report-stats">
          <span className="stat-item">
            Total: <strong>{reports.length}</strong>
          </span>
          <span className="stat-item">
            Showing: <strong>{filteredReports.length}</strong>
          </span>
        </div>
      </div>

      {filteredReports.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No FIR records found</h3>
          <p>{searchTerm ? "Try adjusting your search criteria" : "Start by creating your first FIR"}</p>
          {!searchTerm && (
            <button onClick={() => navigate("/fir-form")} className="btn-primary">
              Create First FIR
            </button>
          )}
        </div>
      ) : (
        <div className="table-container">
          <table className="report-table">
            <thead>
              <tr>
                <th>FIR Number</th>
                <th>District</th>
                <th>Police Station</th>
                <th>Complainant</th>
                <th>Mobile</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((r) => (
                <tr key={r.id}>
                  <td className="fir-number">{r.firNumber || r.id}</td>
                  <td>{r.district}</td>
                  <td>{r.policeStation}</td>
                  <td className="complainant-name">{r.complainantName}</td>
                  <td>{r.complainantMobile}</td>
                  <td>{r.complainantDob ? new Date(r.complainantDob).toLocaleDateString() : '-'}</td>
                  <td className="action-buttons">
                    <button 
                      onClick={() => navigate(`/fir-view/${r.id}`)} 
                      className="btn-view"
                      title="View Details"
                    >
                      👁️ 
                    </button>
                    <button 
                      onClick={() => navigate(`/fir-form/${r.id}`)} 
                      className="btn-edit"
                      title="Edit FIR"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => handleDelete(r.id)} 
                      className="btn-delete"
                      title="Delete FIR"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Report;