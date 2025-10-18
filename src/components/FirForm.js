import React, { useState, useEffect } from "react";
import api from "../api";
import { useParams, useNavigate } from "react-router-dom";

function FirForm() {
  const { id } = useParams(); // For edit
  const navigate = useNavigate();
  
  const [fir, setFir] = useState({
    district: "",
    policeStation: "",
    act: "",
    ipcSection: "",
    generalDiaryReference: "",
    typeOfInformation: "",
    placeOfOccurrence: "",
    complainantName: "",
    complainantDob: "",
    complainantNationality: "",
    complainantAadhaar: "",
    complainantOccupation: "",
    complainantMobile: "",
    complainantAddress: "",
    suspectName: "",
    suspectAddress: "",
    enquiryOfficerName: "",
    enquiryOfficerRank: ""
  });

  const policeStations = ["Station A","Station B","Station C"];
  const ipcSections = ["1860","373","353","420","302"];
  const infoTypes = ["Public Informed","Victim Informed","Criminal Informed"];
  const officerRanks = ["Constable","Head Constable","ASI","PSI","API","PI"];

  // Fetch FIR data if editing
  useEffect(() => {
    if(id){
      api.get(`/fir/${id}`)
        .then(res => setFir(res.data))
        .catch(err => alert("Error fetching FIR data"));
    }
  }, [id]);

  const handleChange = e => setFir({...fir, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try{
      if(id){
        await api.put(`/fir/${id}`, fir);
        alert("FIR updated successfully!");
      } else {
        await api.post("/fir", fir);
        alert("FIR submitted successfully!");
      }
      navigate("/report");
    } catch(err){
      alert(err.response?.data || "Error saving FIR");
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h1>{id ? "Update FIR" : "File New FIR"}</h1>
        <p>Complete the form with accurate information</p>
        <button onClick={() => navigate("/home")} className="btn-secondary">
          ← Back to Dashboard
        </button>
      </div>

      <form onSubmit={handleSubmit} className="fir-form">
        <div className="form-section">
          <h2>Basic Information</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label>District *</label>
              <select name="district" required onChange={handleChange} value={fir.district} className="form-select">
                <option value="">Select District</option>
                <option value="District A">District A</option>
                <option value="District B">District B</option>
              </select>
            </div>

            <div className="form-group">
              <label>Police Station *</label>
              <select name="policeStation" required onChange={handleChange} value={fir.policeStation} className="form-select">
                <option value="">Select Police Station</option>
                {policeStations.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>ACT *</label>
              <input type="text" name="act" placeholder="Enter ACT" required onChange={handleChange} value={fir.act} className="form-input" />
            </div>

            <div className="form-group">
              <label>IPC Section *</label>
              <select name="ipcSection" required onChange={handleChange} value={fir.ipcSection} className="form-select">
                <option value="">Select IPC Section</option>
                {ipcSections.map(ipc => <option key={ipc} value={ipc}>{ipc}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>General Diary Reference</label>
              <input type="text" name="generalDiaryReference" placeholder="Enter GD reference" onChange={handleChange} value={fir.generalDiaryReference} className="form-input"/>
            </div>

            <div className="form-group">
              <label>Type of Information *</label>
              <select name="typeOfInformation" required onChange={handleChange} value={fir.typeOfInformation} className="form-select">
                <option value="">Select Information Type</option>
                {infoTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Place of Occurrence *</label>
            <input type="text" name="placeOfOccurrence" placeholder="Enter place of occurrence" required onChange={handleChange} value={fir.placeOfOccurrence} className="form-input"/>
          </div>
        </div>

        <div className="form-section">
          <h2>Complainant Details</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label>Complainant Name *</label>
              <input type="text" name="complainantName" placeholder="Enter full name" required onChange={handleChange} value={fir.complainantName} className="form-input"/>
            </div>

            <div className="form-group">
              <label>Date of Birth *</label>
              <input type="date" name="complainantDob" required onChange={handleChange} value={fir.complainantDob} className="form-input"/>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Nationality *</label>
              <input type="text" name="complainantNationality" placeholder="Enter nationality" required onChange={handleChange} value={fir.complainantNationality} className="form-input"/>
            </div>

            <div className="form-group">
              <label>Aadhaar Number *</label>
              <input type="text" name="complainantAadhaar" placeholder="Enter Aadhaar number" required onChange={handleChange} value={fir.complainantAadhaar} className="form-input"/>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Occupation *</label>
              <input type="text" name="complainantOccupation" placeholder="Enter occupation" required onChange={handleChange} value={fir.complainantOccupation} className="form-input"/>
            </div>

            <div className="form-group">
              <label>Mobile Number *</label>
              <input type="text" name="complainantMobile" placeholder="Enter 10-digit mobile" required pattern="[0-9]{10}" onChange={handleChange} value={fir.complainantMobile} className="form-input"/>
            </div>
          </div>

          <div className="form-group">
            <label>Address *</label>
            <textarea name="complainantAddress" placeholder="Enter complete address" required onChange={handleChange} value={fir.complainantAddress} className="form-textarea" rows="3"></textarea>
          </div>
        </div>

        <div className="form-section">
          <h2>Suspect Information</h2>
          
          <div className="form-group">
            <label>Suspect Name *</label>
            <input type="text" name="suspectName" placeholder="Enter suspect name" required onChange={handleChange} value={fir.suspectName} className="form-input"/>
          </div>

          <div className="form-group">
            <label>Suspect Address *</label>
            <textarea name="suspectAddress" placeholder="Enter suspect address" required onChange={handleChange} value={fir.suspectAddress} className="form-textarea" rows="3"></textarea>
          </div>
        </div>

        <div className="form-section">
          <h2>Enquiry Officer Details</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label>Officer Name *</label>
              <input type="text" name="enquiryOfficerName" placeholder="Enter officer name" required onChange={handleChange} value={fir.enquiryOfficerName} className="form-input"/>
            </div>

            <div className="form-group">
              <label>Officer Rank *</label>
              <select name="enquiryOfficerRank" required onChange={handleChange} value={fir.enquiryOfficerRank} className="form-select">
                <option value="">Select Rank</option>
                {officerRanks.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate("/report")} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            {id ? "Update FIR" : "Submit FIR"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FirForm;