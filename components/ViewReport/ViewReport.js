import React, { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

const ViewReport = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);

  // Sample reports data
  const reports = [
    {
      id: 1,
      name: 'Complete Blood Count',
      date: '2024-01-15',
      doctor: 'Dr. Sarah Johnson',
      type: 'Blood Test',
      status: 'Normal',
      summary: 'All blood parameters are within normal range. Hemoglobin, white blood cells, and platelet count are healthy.',
      details: {
        'Hemoglobin': '14.2 g/dL',
        'White Blood Cells': '7,200/μL',
        'Platelets': '280,000/μL',
        'Red Blood Cells': '4.8 million/μL'
      },
      aiInsights: [
        'Your blood count indicates excellent overall health',
        'Iron levels are optimal - continue current diet',
        'No signs of infection or anemia detected'
      ]
    },
    {
      id: 2,
      name: 'Chest X-Ray',
      date: '2024-01-10',
      doctor: 'Dr. Michael Chen',
      type: 'X-Ray',
      status: 'Normal',
      summary: 'Clear lung fields with no signs of infection, masses, or abnormalities. Heart size appears normal.',
      details: {
        'Lung Fields': 'Clear bilaterally',
        'Heart Size': 'Normal',
        'Bone Structure': 'Intact',
        'Soft Tissues': 'Normal'
      },
      aiInsights: [
        'Respiratory system appears healthy',
        'No signs of pneumonia or other lung conditions',
        'Cardiovascular silhouette is normal'
      ]
    },
    {
      id: 3,
      name: 'Lipid Panel',
      date: '2024-01-08',
      doctor: 'Dr. Emily Rodriguez',
      type: 'Blood Test',
      status: 'Attention Required',
      summary: 'Cholesterol levels are slightly elevated. Recommend dietary modifications and follow-up in 3 months.',
      details: {
        'Total Cholesterol': '245 mg/dL',
        'LDL Cholesterol': '165 mg/dL',
        'HDL Cholesterol': '45 mg/dL',
        'Triglycerides': '180 mg/dL'
      },
      aiInsights: [
        'LDL cholesterol is above optimal range',
        'Consider reducing saturated fat intake',
        'Regular exercise can help improve HDL levels'
      ]
    }
  ];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || report.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Normal': return '#28a745';
      case 'Attention Required': return '#ffc107';
      case 'Critical': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Normal': return '✅';
      case 'Attention Required': return '⚠️';
      case 'Critical': return '🚨';
      default: return '📄';
    }
  };

  return (
    <section className="about_section_s3 section-padding">
      <div className="container">
        <div className="wrapper">
          {/* Header */}
          <div className="row justify-content-center">
            <div className="col-lg-9 col-12">
              <SectionTitle title={"View Medical Reports"} subtitle={"AI-Powered Report Analysis & Insights"} />
            </div>
          </div>

          {/* Search and Filter */}
          <div className="row mb-4">
            <div className="col-lg-8 mx-auto">
              <div className="service_card">
                <div className="row">
                  <div className="col-md-8 mb-3">
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="🔍 Search reports by name or doctor..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          border: '2px solid #e9ecef',
                          borderRadius: '25px',
                          fontSize: '1rem',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="form-group">
                      <select
                        className="form-control"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          border: '2px solid #e9ecef',
                          borderRadius: '25px',
                          fontSize: '1rem',
                          backgroundColor: 'white'
                        }}
                      >
                        <option value="all">All Types</option>
                        <option value="Blood Test">Blood Test</option>
                        <option value="X-Ray">X-Ray</option>
                        <option value="MRI">MRI</option>
                        <option value="CT Scan">CT Scan</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            {/* Reports List */}
            <div className="col-lg-6 col-12 mb-4">
              <div className="service_card" style={{ maxHeight: '700px', overflowY: 'auto' }}>
                <div className="icon">
                  <i className="flaticon-medical-history"></i>
                </div>
                <div className="content">
                  <h3>Your Reports ({filteredReports.length})</h3>
                  {filteredReports.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6c757d' }}>
                      <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📋</div>
                      <h5>No reports found</h5>
                      <p>Try adjusting your search or filter criteria</p>
                    </div>
                  ) : (
                    <div>
                      {filteredReports.map((report) => (
                        <div
                          key={report.id}
                          className={`report-item ${selectedReport?.id === report.id ? 'active' : ''}`}
                          onClick={() => setSelectedReport(report)}
                          style={{
                            padding: '20px',
                            margin: '15px 0',
                            border: selectedReport?.id === report.id ? '2px solid #2c5aa0' : '1px solid #e9ecef',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            backgroundColor: selectedReport?.id === report.id ? '#f8f9ff' : 'white'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                              <h5 style={{ margin: '0 0 8px 0', color: '#2c3e50', fontWeight: '600' }}>{report.name}</h5>
                              <p style={{ margin: '5px 0', color: '#6c757d', fontSize: '0.9rem' }}>
                                <i className="flaticon-calendar" style={{ marginRight: '8px' }}></i>
                                {report.date}
                              </p>
                              <p style={{ margin: '5px 0', color: '#6c757d', fontSize: '0.9rem' }}>
                                <i className="flaticon-doctor" style={{ marginRight: '8px' }}></i>
                                {report.doctor}
                              </p>
                            </div>
                            <span style={{ 
                              backgroundColor: getStatusColor(report.status), 
                              color: 'white', 
                              padding: '6px 12px', 
                              borderRadius: '20px', 
                              fontSize: '0.8rem',
                              fontWeight: '600'
                            }}>
                              {report.status}
                            </span>
                          </div>
                          <p style={{ margin: '15px 0 0 0', color: '#495057', fontSize: '0.9rem', lineHeight: '1.5' }}>
                            {report.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Report Details */}
            <div className="col-lg-6 col-12">
              <div className="service_card" style={{ minHeight: '700px' }}>
                {selectedReport ? (
                  <div>
                    {/* Report Header */}
                    <div style={{ 
                      padding: '30px', 
                      borderBottom: '2px solid #f8f9fa',
                      background: 'linear-gradient(135deg, #2c5aa0 0%, #1e3a8a 100%)',
                      color: 'white',
                      borderRadius: '15px 15px 0 0'
                    }}>
                      <h3 style={{ margin: '0 0 15px 0', fontSize: '1.5rem', fontWeight: '600' }}>
                        <i className="flaticon-medical-report" style={{ marginRight: '10px' }}></i>
                        {selectedReport.name}
                      </h3>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <p style={{ margin: '5px 0', opacity: 0.9 }}>
                            <i className="flaticon-calendar" style={{ marginRight: '8px' }}></i>
                            {selectedReport.date}
                          </p>
                          <p style={{ margin: '5px 0', opacity: 0.9 }}>
                            <i className="flaticon-doctor" style={{ marginRight: '8px' }}></i>
                            {selectedReport.doctor}
                          </p>
                        </div>
                        <div style={{
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          padding: '15px 20px',
                          borderRadius: '20px',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '1.5rem' }}>{getStatusIcon(selectedReport.status)}</div>
                          <div style={{ fontSize: '0.9rem', fontWeight: '600', marginTop: '5px' }}>{selectedReport.status}</div>
                        </div>
                      </div>
                    </div>

                    {/* Report Content */}
                    <div style={{ padding: '30px' }}>
                      {/* Summary */}
                      <div style={{ marginBottom: '30px' }}>
                        <h4 style={{ color: '#2c3e50', marginBottom: '15px', fontWeight: '600' }}>
                          <i className="flaticon-summary" style={{ marginRight: '10px', color: '#2c5aa0' }}></i>
                          Summary
                        </h4>
                        <p style={{ color: '#495057', lineHeight: '1.6', fontSize: '1rem', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
                          {selectedReport.summary}
                        </p>
                      </div>

                      {/* Detailed Results */}
                      <div style={{ marginBottom: '30px' }}>
                        <h4 style={{ color: '#2c3e50', marginBottom: '15px', fontWeight: '600' }}>
                          <i className="flaticon-test-results" style={{ marginRight: '10px', color: '#2c5aa0' }}></i>
                          Detailed Results
                        </h4>
                        <div style={{ backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
                          {Object.entries(selectedReport.details).map(([key, value]) => (
                            <div key={key} style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '12px 20px',
                              borderBottom: '1px solid #e9ecef'
                            }}>
                              <span style={{ fontWeight: '600', color: '#2c3e50' }}>{key}:</span>
                              <span style={{ color: '#495057' }}>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* AI Insights */}
                      <div style={{ marginBottom: '30px' }}>
                        <h4 style={{ color: '#2c3e50', marginBottom: '15px', fontWeight: '600' }}>
                          <i className="flaticon-ai" style={{ marginRight: '10px', color: '#2c5aa0' }}></i>
                          AI-Powered Insights
                        </h4>
                        <div style={{
                          backgroundColor: '#e8f4fd',
                          border: '1px solid #bee5eb',
                          borderRadius: '8px',
                          padding: '20px'
                        }}>
                          {selectedReport.aiInsights.map((insight, index) => (
                            <div key={index} style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              marginBottom: index < selectedReport.aiInsights.length - 1 ? '15px' : '0'
                            }}>
                              <div style={{ 
                                backgroundColor: '#2c5aa0', 
                                color: 'white', 
                                borderRadius: '50%', 
                                width: '24px', 
                                height: '24px', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                fontSize: '0.8rem', 
                                fontWeight: '600',
                                marginRight: '12px',
                                marginTop: '2px'
                              }}>
                                {index + 1}
                              </div>
                              <p style={{ margin: '0', color: '#2c3e50', lineHeight: '1.5' }}>{insight}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ marginTop: '30px', textAlign: 'center' }}>
                        <button className="theme-btn" style={{ marginRight: '15px' }}>
                          <i className="flaticon-download" style={{ marginRight: '8px' }}></i>
                          Download PDF
                        </button>
                        <button className="theme-btn" style={{
                          backgroundColor: '#28a745',
                          borderColor: '#28a745'
                        }}>
                          <i className="flaticon-share" style={{ marginRight: '8px' }}></i>
                          Share Report
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '100%',
                    padding: '60px 30px',
                    textAlign: 'center',
                    color: '#6c757d'
                  }}>
                    <div style={{ fontSize: '5rem', marginBottom: '30px', color: '#2c5aa0' }}>
                      <i className="flaticon-medical-report"></i>
                    </div>
                    <h4 style={{ color: '#2c3e50', marginBottom: '15px', fontWeight: '600' }}>Select a Report</h4>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                      Choose a report from the list to view detailed analysis and AI-powered insights
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ViewReport;