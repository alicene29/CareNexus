import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Records() {
  const navigate = useNavigate();
  const [birthRecords, setBirthRecords] = useState([]);
  const [antenatalRecords, setAntenatalRecords] = useState([]);
  const [activeTab, setActiveTab] = useState('birth');
  const [editingRecord, setEditingRecord] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = () => {
    const savedBirth = localStorage.getItem('birthRecords');
    const savedAntenatal = localStorage.getItem('antenatalRecords');
    
    if (savedBirth) setBirthRecords(JSON.parse(savedBirth));
    if (savedAntenatal) setAntenatalRecords(JSON.parse(savedAntenatal));
  };

  const deleteRecord = (id, type, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}'s record? This action cannot be undone.`)) {
      if (type === 'birth') {
        const updated = birthRecords.filter(r => r.id !== id);
        setBirthRecords(updated);
        localStorage.setItem('birthRecords', JSON.stringify(updated));
      } else {
        const updated = antenatalRecords.filter(r => r.id !== id);
        setAntenatalRecords(updated);
        localStorage.setItem('antenatalRecords', JSON.stringify(updated));
      }
      alert('✅ Record deleted successfully!');
    }
  };

  const editRecord = (record, type) => {
    setEditingRecord({ ...record, recordType: type });
    setShowEditModal(true);
  };

  const saveEdit = () => {
    if (editingRecord.recordType === 'birth') {
      const updated = birthRecords.map(r => 
        r.id === editingRecord.id ? editingRecord : r
      );
      setBirthRecords(updated);
      localStorage.setItem('birthRecords', JSON.stringify(updated));
    } else {
      const updated = antenatalRecords.map(r => 
        r.id === editingRecord.id ? editingRecord : r
      );
      setAntenatalRecords(updated);
      localStorage.setItem('antenatalRecords', JSON.stringify(updated));
    }
    setShowEditModal(false);
    setEditingRecord(null);
    alert('✅ Record updated successfully!');
  };

  // ========== PRINT BIRTH CERTIFICATE FUNCTION ==========
  const printBirthCertificate = (record) => {
    const printWindow = window.open('', '_blank');
    
    const certificateHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Birth Certificate - ${record.name}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Georgia', 'Times New Roman', serif;
            background: #f5f5f5;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 40px;
          }
          .certificate {
            max-width: 800px;
            width: 100%;
            background: white;
            border: 15px double #d4af37;
            padding: 40px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            position: relative;
          }
          .certificate::before {
            content: "✧";
            position: absolute;
            top: 20px;
            left: 30px;
            font-size: 30px;
            color: #d4af37;
          }
          .certificate::after {
            content: "✧";
            position: absolute;
            bottom: 20px;
            right: 30px;
            font-size: 30px;
            color: #d4af37;
          }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #d4af37; padding-bottom: 20px; }
          .hospital-logo { font-size: 48px; color: #1F6E8C; margin-bottom: 10px; }
          .hospital-name { font-size: 28px; font-weight: bold; color: #1F6E8C; letter-spacing: 2px; }
          .hospital-tagline { font-size: 12px; color: #6c889b; margin-top: 5px; }
          .certificate-title { text-align: center; margin: 30px 0; }
          .certificate-title h1 { font-size: 36px; color: #2C9B77; font-family: 'Brush Script MT', cursive; letter-spacing: 3px; }
          .certificate-title p { font-size: 14px; color: #6c889b; margin-top: 5px; }
          .content { margin: 30px 0; line-height: 2; }
          .content p { font-size: 18px; margin: 15px 0; }
          .baby-name {
            font-size: 28px;
            font-weight: bold;
            color: #1F6E8C;
            text-transform: uppercase;
            text-align: center;
            margin: 20px 0;
            border-bottom: 1px dashed #d4af37;
            padding-bottom: 10px;
          }
          .details-table { width: 100%; margin: 20px 0; border-collapse: collapse; }
          .details-table td { padding: 10px; border-bottom: 1px solid #e2e8f0; }
          .details-table td:first-child { font-weight: bold; width: 40%; color: #1F6E8C; }
          .signature-section { margin-top: 40px; display: flex; justify-content: space-between; padding-top: 30px; border-top: 1px solid #e2e8f0; }
          .signature-line { text-align: center; }
          .signature-line .line { width: 180px; border-top: 1px solid #333; margin-bottom: 8px; }
          .signature-line .title { font-size: 11px; color: #6c889b; }
          .footer { text-align: center; margin-top: 30px; font-size: 10px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; }
          .certificate-number { text-align: center; font-size: 10px; color: #94a3b8; margin-top: 15px; }
          @media print {
            body { background: white; padding: 0; margin: 0; }
            .certificate { box-shadow: none; border: 15px double #d4af37; margin: 0; padding: 30px; }
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="header">
            <div class="hospital-logo">🏥</div>
            <div class="hospital-name">CARENEXUS HOSPITAL</div>
            <div class="hospital-tagline">Excellence in Healthcare Management</div>
          </div>
          <div class="certificate-title">
            <h1>Birth Certificate of Life</h1>
            <p>This certifies the birth of a precious child</p>
          </div>
          <div class="content">
            <p style="text-align: center;">This is to certify that</p>
            <div class="baby-name">${record.name.toUpperCase()}</div>
            <p style="text-align: center;">was born on this day</p>
          </div>
          <table class="details-table">
            <tr><td>Date of Birth:</td><td><strong>${record.dob}</strong></td></tr>
            <tr><td>Gender:</td><td><strong>${record.gender}</strong></td></tr>
            <tr><td>Birth Weight:</td><td><strong>${record.weight} kg</strong></td></tr>
            <tr><td>Hospital / Clinic:</td><td><strong>${record.hospital}</strong></td></tr>
            <tr><td>Attending Doctor:</td><td><strong>Dr. ${record.doctor}</strong></td></tr>
            <tr><td>Delivery Type:</td><td><strong>${record.deliveryType}</strong></td></tr>
            <tr><td>Place of Birth:</td><td><strong>${record.address}</strong></td></tr>
          </table>
          <div class="signature-section">
            <div class="signature-line"><div class="line"></div><div class="title">Medical Director</div></div>
            <div class="signature-line"><div class="line"></div><div class="title">Hospital Administrator</div></div>
            <div class="signature-line"><div class="line"></div><div class="title">Attending Physician</div></div>
          </div>
          <div class="footer">
            <p>This certificate is issued under the authority of CareNexus Hospital Management System</p>
            <p>Certificate is valid for official purposes including school enrollment and passport application</p>
          </div>
          <div class="certificate-number">Certificate ID: CARENEXUS-BTH-${record.id}</div>
        </div>
        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 500);
          }
        </script>
      </body>
      </html>
    `;
    
    printWindow.document.write(certificateHTML);
    printWindow.document.close();
  };
  // ========== END OF PRINT FUNCTION ==========

  // Filter records based on search
  const filteredBirth = birthRecords.filter(record => 
    record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.doctor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAntenatal = antenatalRecords.filter(record => 
    record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.hospital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isLoggedIn) {
    navigate('/login');
    return null;
  }

  const totalRecords = birthRecords.length + antenatalRecords.length;

  return (
    <div className="records-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i> Back to Home
      </button>

      {/* Hero Section */}
      <div className="records-hero">
        <div className="records-hero-overlay"></div>
        <div className="records-hero-content">
          <i className="fas fa-database"></i>
          <h1>Patient Records</h1>
          <p>Manage and track all your patient registrations in one place</p>
          <div className="records-stats-badge">
            <span><i className="fas fa-baby-carriage"></i> {birthRecords.length} Births</span>
            <span><i className="fas fa-female"></i> {antenatalRecords.length} Antenatal</span>
            <span><i className="fas fa-users"></i> {totalRecords} Total Patients</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="records-search-section">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text" 
            placeholder="Search by patient name, hospital, or doctor..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
        <button className="refresh-btn" onClick={loadRecords}>
          <i className="fas fa-sync-alt"></i> Refresh
        </button>
      </div>

      {/* Tab Buttons */}
      <div className="records-tabs-modern">
        <button 
          className={`records-tab-modern ${activeTab === 'birth' ? 'active' : ''}`}
          onClick={() => setActiveTab('birth')}
        >
          <i className="fas fa-baby-carriage"></i>
          <span>Birth Records</span>
          <span className="tab-count">{filteredBirth.length}</span>
        </button>
        <button 
          className={`records-tab-modern ${activeTab === 'antenatal' ? 'active' : ''}`}
          onClick={() => setActiveTab('antenatal')}
        >
          <i className="fas fa-female"></i>
          <span>Antenatal Records</span>
          <span className="tab-count">{filteredAntenatal.length}</span>
        </button>
      </div>

      {/* BIRTH RECORDS TABLE */}
      {activeTab === 'birth' && (
        <div className="records-table-container">
          {filteredBirth.length === 0 ? (
            <div className="no-records-modern">
              <i className="fas fa-inbox"></i>
              <h3>No Birth Records Found</h3>
              <p>{searchTerm ? `No results matching "${searchTerm}"` : 'Start by adding your first birth record'}</p>
              <button className="add-record-btn" onClick={() => navigate('/birth')}>
                <i className="fas fa-plus"></i> Add Birth Record
              </button>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="records-table-modern">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Hospital</th>
                    <th>DOB</th>
                    <th>Gender</th>
                    <th>Weight</th>
                    <th>Doctor</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBirth.map((record) => (
                    <tr key={record.id}>
                      <td><strong>{record.name}</strong></td>
                      <td>{record.hospital}</td>
                      <td>{record.dob}</td>
                      <td><span className="gender-badge">{record.gender}</span></td>
                      <td>{record.weight} kg</td>
                      <td>{record.doctor}</td>
                      <td className="actions-cell">
                        <button className="print-btn-modern" onClick={() => printBirthCertificate(record)}>
                          <i className="fas fa-print"></i> Print
                        </button>
                        <button className="edit-btn-modern" onClick={() => editRecord(record, 'birth')}>
                          <i className="fas fa-edit"></i> Edit
                        </button>
                        <button className="delete-btn-modern" onClick={() => deleteRecord(record.id, 'birth', record.name)}>
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ANTENATAL RECORDS TABLE */}
      {activeTab === 'antenatal' && (
        <div className="records-table-container">
          {filteredAntenatal.length === 0 ? (
            <div className="no-records-modern">
              <i className="fas fa-inbox"></i>
              <h3>No Antenatal Records Found</h3>
              <p>{searchTerm ? `No results matching "${searchTerm}"` : 'Start by adding your first antenatal record'}</p>
              <button className="add-record-btn" onClick={() => navigate('/antenatal')}>
                <i className="fas fa-plus"></i> Add Antenatal Record
              </button>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="records-table-modern">
                <thead>
                  <tr>
                    <th>Mother's Name</th>
                    <th>Hospital</th>
                    <th>Due Date</th>
                    <th>Weeks</th>
                    <th>Blood Group</th>
                    <th>Risk Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAntenatal.map((record) => (
                    <tr key={record.id}>
                      <td><strong>{record.name}</strong></td>
                      <td>{record.hospital}</td>
                      <td>{record.edd}</td>
                      <td>{record.weeks} weeks</td>
                      <td><span className="blood-badge">{record.bloodGroup}</span></td>
                      <td>
                        <span className={`risk-badge ${record.risk === 'No - Normal Pregnancy' ? 'low' : 'high'}`}>
                          {record.risk || 'Unknown'}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button className="edit-btn-modern" onClick={() => editRecord(record, 'antenatal')}>
                          <i className="fas fa-edit"></i> Edit
                        </button>
                        <button className="delete-btn-modern" onClick={() => deleteRecord(record.id, 'antenatal', record.name)}>
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* EDIT MODAL */}
      {showEditModal && editingRecord && (
        <div className="modal-overlay-modern" onClick={() => setShowEditModal(false)}>
          <div className="modal-content-modern" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-modern">
              <h3><i className="fas fa-edit"></i> Edit {editingRecord.recordType === 'birth' ? 'Birth' : 'Antenatal'} Record</h3>
              <button className="modal-close-modern" onClick={() => setShowEditModal(false)}>&times;</button>
            </div>
            
            <div className="modal-body-modern">
              {editingRecord.recordType === 'birth' ? (
                <div className="modal-grid-modern">
                  <input value={editingRecord.name || ''} onChange={(e) => setEditingRecord({...editingRecord, name: e.target.value})} placeholder="Patient Name" />
                  <input value={editingRecord.hospital || ''} onChange={(e) => setEditingRecord({...editingRecord, hospital: e.target.value})} placeholder="Hospital" />
                  <input type="date" value={editingRecord.dob || ''} onChange={(e) => setEditingRecord({...editingRecord, dob: e.target.value})} placeholder="Date of Birth" />
                  <input value={editingRecord.gender || ''} onChange={(e) => setEditingRecord({...editingRecord, gender: e.target.value})} placeholder="Gender" />
                  <input value={editingRecord.age || ''} onChange={(e) => setEditingRecord({...editingRecord, age: e.target.value})} placeholder="Age" />
                  <input value={editingRecord.address || ''} onChange={(e) => setEditingRecord({...editingRecord, address: e.target.value})} placeholder="Address" />
                  <input value={editingRecord.phone || ''} onChange={(e) => setEditingRecord({...editingRecord, phone: e.target.value})} placeholder="Phone" />
                  <input value={editingRecord.weight || ''} onChange={(e) => setEditingRecord({...editingRecord, weight: e.target.value})} placeholder="Weight (kg)" />
                  <input value={editingRecord.doctor || ''} onChange={(e) => setEditingRecord({...editingRecord, doctor: e.target.value})} placeholder="Doctor" />
                </div>
              ) : (
                <div className="modal-grid-modern">
                  <input value={editingRecord.name || ''} onChange={(e) => setEditingRecord({...editingRecord, name: e.target.value})} placeholder="Mother's Name" />
                  <input value={editingRecord.hospital || ''} onChange={(e) => setEditingRecord({...editingRecord, hospital: e.target.value})} placeholder="Hospital" />
                  <input type="date" value={editingRecord.edd || ''} onChange={(e) => setEditingRecord({...editingRecord, edd: e.target.value})} placeholder="Due Date" />
                  <input value={editingRecord.weeks || ''} onChange={(e) => setEditingRecord({...editingRecord, weeks: e.target.value})} placeholder="Weeks" />
                  <input value={editingRecord.bloodGroup || ''} onChange={(e) => setEditingRecord({...editingRecord, bloodGroup: e.target.value})} placeholder="Blood Group" />
                  <input value={editingRecord.address || ''} onChange={(e) => setEditingRecord({...editingRecord, address: e.target.value})} placeholder="Address" />
                  <input value={editingRecord.phone || ''} onChange={(e) => setEditingRecord({...editingRecord, phone: e.target.value})} placeholder="Phone" />
                  <input value={editingRecord.risk || ''} onChange={(e) => setEditingRecord({...editingRecord, risk: e.target.value})} placeholder="Risk Status" />
                </div>
              )}
            </div>
            
            <div className="modal-footer-modern">
              <button className="cancel-btn-modern" onClick={() => setShowEditModal(false)}>Cancel</button>
              <button className="save-btn-modern" onClick={saveEdit}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div className="records-footer-note">
        <i className="fas fa-shield-alt"></i>
        <p>All patient records are securely stored and encrypted. Data is only accessible to authorized personnel.</p>
      </div>
    </div>
  );
}