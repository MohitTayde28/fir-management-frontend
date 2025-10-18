import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function FirView() {
  const { id } = useParams();
  const [fir, setFir] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/fir/${id}`)
      .then(res => {
        setFir(res.data);
        setLoading(false);
      })
      .catch(err => {
        alert("Error fetching FIR data");
        setLoading(false);
      });
  }, [id]);

  const formatLabel = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace(/([a-z])([A-Z])/g, '$1 $2');
  };

  if (loading) {
    return (
      <div className="view-container">
        <div className="loading">Loading FIR details...</div>
      </div>
    );
  }

  return (
    <div className="view-container">
      <div className="view-header">
        <h1>FIR Details</h1>
        <div className="view-actions">
          <button onClick={() => navigate("/home")} className="btn-secondary">
            ← Back to Dashboard
          </button>
          <button onClick={() => navigate("/report")} className="btn-secondary">
            All Reports
          </button>
          <button onClick={() => navigate(`/fir-form/${id}`)} className="btn-primary">
            Edit FIR
          </button>
        </div>
      </div>

      <div className="view-content">
        <div className="detail-section">
          <h2>Basic Information</h2>
          <div className="detail-grid">
            {['district', 'policeStation', 'act', 'ipcSection', 'generalDiaryReference', 'typeOfInformation', 'placeOfOccurrence'].map(key => (
              <div key={key} className="detail-item">
                <span className="detail-label">{formatLabel(key)}:</span>
                <span className="detail-value">{fir[key] || 'Not specified'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h2>Complainant Details</h2>
          <div className="detail-grid">
            {['complainantName', 'complainantDob', 'complainantNationality', 'complainantAadhaar', 'complainantOccupation', 'complainantMobile'].map(key => (
              <div key={key} className="detail-item">
                <span className="detail-label">{formatLabel(key)}:</span>
                <span className="detail-value">{fir[key] || 'Not specified'}</span>
              </div>
            ))}
            <div className="detail-item full-width">
              <span className="detail-label">Address:</span>
              <span className="detail-value">{fir.complainantAddress || 'Not specified'}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Suspect Information</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Suspect Name:</span>
              <span className="detail-value">{fir.suspectName || 'Not specified'}</span>
            </div>
            <div className="detail-item full-width">
              <span className="detail-label">Suspect Address:</span>
              <span className="detail-value">{fir.suspectAddress || 'Not specified'}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Enquiry Officer</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Officer Name:</span>
              <span className="detail-value">{fir.enquiryOfficerName || 'Not specified'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Officer Rank:</span>
              <span className="detail-value">{fir.enquiryOfficerRank || 'Not specified'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirView;