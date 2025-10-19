import React, { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

const TimelineView = ({ hclass = '' }) => {
    const [selectedPeriod, setSelectedPeriod] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [filterType, setFilterType] = useState('all');

    // Sample timeline data combining reports and vitals
    const timelineData = [
        {
            id: 1,
            type: 'report',
            title: 'Blood Test Report',
            category: 'Lab Report',
            date: '2024-01-15',
            time: '10:30 AM',
            doctor: 'Dr. Ahmed Khan',
            status: 'Normal',
            summary: 'Complete Blood Count showing normal hemoglobin levels',
            icon: '🩸'
        },
        {
            id: 2,
            type: 'vital',
            title: 'Blood Pressure Reading',
            category: 'Manual Entry',
            date: '2024-01-14',
            time: '08:15 AM',
            value: '120/80 mmHg',
            status: 'Normal',
            notes: 'Morning reading after medication',
            icon: '💓'
        },
        {
            id: 3,
            type: 'vital',
            title: 'Blood Sugar Level',
            category: 'Manual Entry',
            date: '2024-01-14',
            time: '07:45 AM',
            value: '95 mg/dL',
            status: 'Normal',
            notes: 'Fasting glucose level',
            icon: '🍯'
        },
        {
            id: 4,
            type: 'report',
            title: 'X-Ray Chest',
            category: 'Radiology',
            date: '2024-01-10',
            time: '02:00 PM',
            doctor: 'Dr. Sarah Ali',
            status: 'Normal',
            summary: 'Clear lung fields with no abnormalities',
            icon: '🫁'
        },
        {
            id: 5,
            type: 'vital',
            title: 'Weight Measurement',
            category: 'Manual Entry',
            date: '2024-01-09',
            time: '06:30 AM',
            value: '72 kg',
            status: 'Normal',
            notes: 'Weekly weight check',
            icon: '⚖️'
        },
        {
            id: 6,
            type: 'report',
            title: 'Diabetes Check',
            category: 'Lab Report',
            date: '2024-01-08',
            time: '11:00 AM',
            doctor: 'Dr. Hassan Ahmed',
            status: 'Controlled',
            summary: 'HbA1c at 6.8% showing good diabetes control',
            icon: '🩺'
        },
        {
            id: 7,
            type: 'vital',
            title: 'Heart Rate',
            category: 'Manual Entry',
            date: '2024-01-07',
            time: '09:20 AM',
            value: '72 bpm',
            status: 'Normal',
            notes: 'Resting heart rate',
            icon: '❤️'
        }
    ];

    // Filter data based on selected filters
    const filteredData = timelineData.filter(item => {
        // Filter by category
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        
        // Filter by time period
        if (selectedPeriod !== 'all') {
            const itemDate = new Date(item.date);
            const today = new Date();
            const daysDiff = Math.floor((today - itemDate) / (1000 * 60 * 60 * 24));
            
            switch (selectedPeriod) {
                case 'week':
                    return daysDiff <= 7;
                case 'month':
                    return daysDiff <= 30;
                case 'year':
                    return daysDiff <= 365;
                default:
                    return true;
            }
        }
        
        return true;
    });

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'normal':
                return '#28a745';
            case 'controlled':
                return '#17a2b8';
            case 'high':
                return '#ffc107';
            case 'critical':
                return '#dc3545';
            default:
                return '#6c757d';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    };

    return (
        <section className={`about_section_s3 section-padding ${hclass}`} id="timeline-view">
            <div className="container">
                <div className="wrapper">
                    <div className="row justify-content-center">
                        <div className="col-lg-9 col-12">
                            <SectionTitle title={"Health Timeline"} subtitle={"Complete chronological view of your health records and vitals"} />
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="row" style={{ marginBottom: '30px' }}>
                        <div className="col-lg-12">
                            <div className="service_card">
                            <div>
                                <label style={{ color: '#333', fontWeight: '600', marginRight: '10px' }}>
                                    Filter by Type:
                                </label>
                                <select
                                    value={filterType}
                                    onChange={(e) => setFilterType(e.target.value)}
                                    style={{
                                        padding: '8px 12px',
                                        borderRadius: '6px',
                                        border: '1px solid #ddd',
                                        backgroundColor: '#fff',
                                        color: '#333'
                                    }}
                                >
                                    <option value="all">All Records</option>
                                    <option value="report">Reports Only</option>
                                    <option value="vital">Vitals Only</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ color: '#333', fontWeight: '600', marginRight: '10px' }}>
                                    Time Period:
                                </label>
                                <select
                                    value={selectedPeriod}
                                    onChange={(e) => setSelectedPeriod(e.target.value)}
                                    style={{
                                        padding: '8px 12px',
                                        borderRadius: '6px',
                                        border: '1px solid #ddd',
                                        backgroundColor: '#fff',
                                        color: '#333'
                                    }}
                                >
                                    <option value="all">All Time</option>
                                    <option value="week">Last Week</option>
                                    <option value="month">Last Month</option>
                                    <option value="3months">Last 3 Months</option>
                                </select>
                            </div>

                            <div style={{ marginLeft: 'auto' }}>
                                <span style={{ color: '#666', fontSize: '14px' }}>
                                    Showing {filteredData.length} records
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className="row">
                    <div className="col-lg-12">
                        <div className="timeline-container" style={{ position: 'relative' }}>
                            {/* Timeline Line */}
                            <div style={{
                                position: 'absolute',
                                left: '30px',
                                top: '0',
                                bottom: '0',
                                width: '2px',
                                backgroundColor: '#e0e0e0',
                                zIndex: '1'
                            }}></div>

                            {filteredData.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <div key={item.id} className="timeline-item" style={{
                                        position: 'relative',
                                        marginBottom: '30px',
                                        paddingLeft: '80px'
                                    }}>
                                        {/* Timeline Dot */}
                                        <div style={{
                                            position: 'absolute',
                                            left: '20px',
                                            top: '20px',
                                            width: '20px',
                                            height: '20px',
                                            borderRadius: '50%',
                                            backgroundColor: item.type === 'report' ? '#2c5aa0' : '#28a745',
                                            border: '3px solid #fff',
                                            boxShadow: '0 0 0 3px #e0e0e0',
                                            zIndex: '2',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '8px'
                                        }}>
                                            {item.type === 'report' ? '📄' : '📊'}
                                        </div>

                                        {/* Timeline Content */}
                                        <div style={{
                                            backgroundColor: '#fff',
                                            padding: '25px',
                                            borderRadius: '12px',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                            border: '1px solid #f0f0f0',
                                            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 6px 25px rgba(0,0,0,0.15)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                                        }}>
                                            {/* Header */}
                                            <div style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'flex-start',
                                                marginBottom: '15px',
                                                flexWrap: 'wrap',
                                                gap: '10px'
                                            }}>
                                                <div style={{ flex: '1' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                                                        <span style={{ fontSize: '20px' }}>{item.icon}</span>
                                                        <h5 style={{ color: '#2c5aa0', marginBottom: '0' }}>{item.title}</h5>
                                                    </div>
                                                    <p style={{ color: '#666', fontSize: '12px', marginBottom: '0' }}>
                                                        {item.category} • {formatDate(item.date)} • {item.time}
                                                    </p>
                                                </div>
                                                <span style={{
                                                    backgroundColor: getStatusColor(item.status),
                                                    color: 'white',
                                                    padding: '4px 12px',
                                                    borderRadius: '20px',
                                                    fontSize: '11px',
                                                    fontWeight: '600'
                                                }}>
                                                    {item.status}
                                                </span>
                                            </div>

                                            {/* Content */}
                                            <div style={{ marginBottom: '15px' }}>
                                                {item.type === 'report' ? (
                                                    <div>
                                                        <p style={{ color: '#333', marginBottom: '8px' }}>
                                                            <strong>Doctor:</strong> {item.doctor}
                                                        </p>
                                                        <p style={{ color: '#555', marginBottom: '0', lineHeight: '1.5' }}>
                                                            {item.summary}
                                                        </p>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <p style={{ color: '#333', marginBottom: '8px' }}>
                                                            <strong>Value:</strong> 
                                                            <span style={{
                                                                color: '#2c5aa0',
                                                                fontWeight: '600',
                                                                marginLeft: '8px'
                                                            }}>
                                                                {item.value}
                                                            </span>
                                                        </p>
                                                        {item.notes && (
                                                            <p style={{ color: '#555', marginBottom: '0', lineHeight: '1.5' }}>
                                                                <strong>Notes:</strong> {item.notes}
                                                            </p>
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Actions */}
                                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                                {item.type === 'report' ? (
                                                    <>
                                                        <button style={{
                                                            backgroundColor: '#2c5aa0',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '6px 12px',
                                                            borderRadius: '4px',
                                                            fontSize: '12px',
                                                            cursor: 'pointer'
                                                        }}>
                                                            View Full Report
                                                        </button>
                                                        <button style={{
                                                            backgroundColor: '#28a745',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '6px 12px',
                                                            borderRadius: '4px',
                                                            fontSize: '12px',
                                                            cursor: 'pointer'
                                                        }}>
                                                            Download
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button style={{
                                                            backgroundColor: '#17a2b8',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '6px 12px',
                                                            borderRadius: '4px',
                                                            fontSize: '12px',
                                                            cursor: 'pointer'
                                                        }}>
                                                            Edit Entry
                                                        </button>
                                                        <button style={{
                                                            backgroundColor: '#6c757d',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '6px 12px',
                                                            borderRadius: '4px',
                                                            fontSize: '12px',
                                                            cursor: 'pointer'
                                                        }}>
                                                            Add Note
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '60px 20px',
                                    backgroundColor: '#f8f9fa',
                                    borderRadius: '12px',
                                    border: '2px dashed #dee2e6'
                                }}>
                                    <div style={{ fontSize: '48px', color: '#dee2e6', marginBottom: '20px' }}>📅</div>
                                    <h4 style={{ color: '#6c757d', marginBottom: '10px' }}>No Records Found</h4>
                                    <p style={{ color: '#6c757d', marginBottom: '0' }}>
                                        No health records match your current filter criteria
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Summary Stats */}
                {filteredData.length > 0 && (
                    <div className="row" style={{ marginTop: '40px' }}>
                        <div className="col-lg-12">
                            <div style={{
                                backgroundColor: '#f8f9ff',
                                padding: '25px',
                                borderRadius: '12px',
                                border: '1px solid #e0e6ff'
                            }}>
                                <h5 style={{ color: '#2c5aa0', marginBottom: '15px' }}>Timeline Summary</h5>
                                <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                                    <div>
                                        <span style={{ color: '#666', fontSize: '14px' }}>Total Reports: </span>
                                        <strong style={{ color: '#2c5aa0' }}>
                                            {filteredData.filter(item => item.type === 'report').length}
                                        </strong>
                                    </div>
                                    <div>
                                        <span style={{ color: '#666', fontSize: '14px' }}>Total Vitals: </span>
                                        <strong style={{ color: '#28a745' }}>
                                            {filteredData.filter(item => item.type === 'vital').length}
                                        </strong>
                                    </div>
                                    <div>
                                        <span style={{ color: '#666', fontSize: '14px' }}>Date Range: </span>
                                        <strong style={{ color: '#333' }}>
                                            {filteredData.length > 0 && 
                                                `${filteredData[filteredData.length - 1].date} to ${filteredData[0].date}`
                                            }
                                        </strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                </div>
            </div>
        </section>
    );
};

export default TimelineView;