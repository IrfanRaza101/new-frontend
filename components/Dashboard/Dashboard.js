import React, { useState } from 'react';
import Link from 'next/link';
import SectionTitle from '../SectionTitle/SectionTitle';

const Dashboard = ({ hclass }) => {
    const [activeTab, setActiveTab] = useState('overview');

    // Sample data for demonstration
    const vitalsData = [
        { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', icon: 'flaticon-blood-pressure', color: '#4CAF50' },
        { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', icon: 'flaticon-heart-rate', color: '#2196F3' },
        { label: 'Temperature', value: '98.6', unit: '°F', status: 'normal', icon: 'flaticon-temperature', color: '#FF9800' },
        { label: 'Weight', value: '70', unit: 'kg', status: 'normal', icon: 'flaticon-weight', color: '#9C27B0' }
    ];

    const summaryStats = [
        { label: 'Total Reports', value: '24', icon: 'flaticon-medical-report', color: '#2196F3', description: 'All medical reports' },
        { label: 'Pending Reviews', value: '3', icon: 'flaticon-pending', color: '#FF9800', description: 'Awaiting review' },
        { label: 'Normal Results', value: '18', icon: 'flaticon-normal', color: '#4CAF50', description: 'Healthy results' },
        { label: 'Flagged Results', value: '3', icon: 'flaticon-flag', color: '#F44336', description: 'Need attention' }
    ];

    const recentReports = [
        { id: 1, name: 'Blood Test', date: '2024-01-15', type: 'Laboratory', status: 'Completed', priority: 'normal' },
        { id: 2, name: 'X-Ray Chest', date: '2024-01-12', type: 'Radiology', status: 'Under Review', priority: 'high' },
        { id: 3, name: 'ECG Report', date: '2024-01-10', type: 'Cardiology', status: 'Completed', priority: 'normal' },
        { id: 4, name: 'MRI Scan', date: '2024-01-08', type: 'Radiology', status: 'Completed', priority: 'urgent' }
    ];

    const quickActions = [
        { title: 'Upload Report', icon: 'flaticon-upload', color: '#2196F3', description: 'Upload new medical reports', link: '#upload' },
        { title: 'Add Vitals', icon: 'flaticon-heart-rate', color: '#4CAF50', description: 'Record vital signs', link: '#vitals' },
        { title: 'View Timeline', icon: 'flaticon-calendar', color: '#FF9800', description: 'Health history timeline', link: '#timeline' },
        { title: 'Contact Doctor', icon: 'flaticon-chat', color: '#9C27B0', description: 'Get medical consultation', link: '#contact' }
    ];

    const navigationTabs = [
        { id: 'overview', label: 'Overview', icon: 'flaticon-dashboard' },
        { id: 'vitals', label: 'Vitals', icon: 'flaticon-heart-rate' },
        { id: 'reports', label: 'Reports', icon: 'flaticon-medical-report' },
        { id: 'timeline', label: 'Timeline', icon: 'flaticon-calendar' }
    ];

    const renderTabContent = () => {
        switch(activeTab) {
            case 'overview':
                return (
                    <>
                        {/* Quick Actions */}
                        <div style={{ 
                        marginBottom: 'clamp(30px, 5vw, 50px)',
                        padding: '0 clamp(5px, 1vw, 10px)'
                    }}>
                            <h3 style={{ 
                                color: '#2c3e50', 
                                fontWeight: '600', 
                                marginBottom: '20px',
                                fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
                            }}>
                                Quick Actions
                            </h3>
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                                gap: 'clamp(15px, 3vw, 25px)',
                                marginBottom: 'clamp(30px, 5vw, 50px)',
                                padding: '0 clamp(5px, 1vw, 10px)'
                            }}>
                                {quickActions.map((action, index) => (
                                    <div key={index} style={{
                                        backgroundColor: 'white',
                                        border: '1px solid #e9ecef',
                                        borderRadius: '12px',
                                        padding: '20px',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                        minHeight: '120px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ 
                                            fontSize: '2rem', 
                                            color: action.color, 
                                            marginBottom: '10px' 
                                        }}>
                                            <i className={action.icon}></i>
                                        </div>
                                        <h4 style={{ 
                                            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', 
                                            marginBottom: '8px',
                                            color: '#2c3e50',
                                            fontWeight: '600',
                                            lineHeight: '1.3'
                                        }}>
                                            {action.title}
                                        </h4>
                                        <p style={{ 
                                            color: '#6c757d', 
                                            fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', 
                                            margin: 0,
                                            lineHeight: '1.4'
                                        }}>
                                            {action.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Health Summary Statistics */}
                        <div style={{ marginBottom: '40px' }}>
                            <h3 style={{ 
                                color: '#2c3e50', 
                                fontWeight: '600', 
                                marginBottom: '20px',
                                fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
                            }}>
                                Health Summary
                            </h3>
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                                gap: 'clamp(15px, 3vw, 25px)',
                                marginBottom: 'clamp(30px, 5vw, 50px)',
                                padding: '0 clamp(5px, 1vw, 10px)'
                            }}>
                                {summaryStats.map((stat, index) => (
                                    <div key={index} style={{
                                        backgroundColor: `${stat.color}10`,
                                        border: `2px solid ${stat.color}30`,
                                        borderRadius: '12px',
                                        padding: '20px',
                                        textAlign: 'center',
                                        minHeight: '140px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }}>
                                        <div style={{ 
                                            fontSize: '2rem', 
                                            color: stat.color, 
                                            marginBottom: '10px' 
                                        }}>
                                            <i className={stat.icon}></i>
                                        </div>
                                        <h2 style={{ 
                                            fontSize: 'clamp(1.8rem, 4vw, 2.2rem)', 
                                            color: stat.color, 
                                            marginBottom: '8px',
                                            fontWeight: '700',
                                            lineHeight: '1'
                                        }}>
                                            {stat.value}
                                        </h2>
                                        <h4 style={{ 
                                            fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', 
                                            marginBottom: '5px',
                                            color: '#2c3e50',
                                            fontWeight: '600',
                                            lineHeight: '1.2'
                                        }}>
                                            {stat.label}
                                        </h4>
                                        <p style={{ 
                                            color: '#6c757d', 
                                            fontSize: 'clamp(0.7rem, 2vw, 0.85rem)', 
                                            margin: 0,
                                            lineHeight: '1.3'
                                        }}>
                                            {stat.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                );
            case 'vitals':
                return (
                    <div style={{ marginBottom: '40px' }}>
                        <h3 style={{ 
                            color: '#2c3e50', 
                            fontWeight: '600', 
                            marginBottom: '20px',
                            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
                        }}>
                            Current Vitals
                        </h3>
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
                            gap: 'clamp(15px, 3vw, 25px)',
                            marginBottom: 'clamp(30px, 5vw, 50px)',
                            padding: '0 clamp(5px, 1vw, 10px)'
                        }}>
                            {vitalsData.map((vital, index) => (
                                <div key={index} style={{
                                    backgroundColor: `${vital.color}10`,
                                    border: `2px solid ${vital.color}30`,
                                    borderRadius: '12px',
                                    padding: '20px',
                                    textAlign: 'center',
                                    minHeight: '150px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>
                                    <div style={{ 
                                        fontSize: '2rem', 
                                        color: vital.color, 
                                        marginBottom: '10px' 
                                    }}>
                                        <i className={vital.icon}></i>
                                    </div>
                                    <h4 style={{ 
                                        fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', 
                                        marginBottom: '8px',
                                        color: '#2c3e50',
                                        fontWeight: '600',
                                        lineHeight: '1.2'
                                    }}>
                                        {vital.label}
                                    </h4>
                                    <h2 style={{ 
                                        fontSize: 'clamp(1.5rem, 4vw, 1.8rem)', 
                                        color: vital.color, 
                                        marginBottom: '8px',
                                        fontWeight: '700',
                                        lineHeight: '1'
                                    }}>
                                        {vital.value} <span style={{ 
                                            fontSize: 'clamp(0.8rem, 2vw, 1rem)',
                                            fontWeight: '400'
                                        }}>
                                            {vital.unit}
                                        </span>
                                    </h2>
                                    <span style={{
                                        backgroundColor: vital.status === 'normal' ? '#28a745' : '#ffc107',
                                        color: vital.status === 'normal' ? 'white' : '#212529',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        fontSize: 'clamp(0.7rem, 2vw, 0.85rem)',
                                        fontWeight: '500',
                                        textTransform: 'capitalize'
                                    }}>
                                        {vital.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'reports':
                return (
                    <div style={{ marginBottom: '40px' }}>
                        <h3 style={{ 
                            color: '#2c3e50', 
                            fontWeight: '600', 
                            marginBottom: '20px',
                            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
                        }}>
                            Recent Reports
                        </h3>
                        <div style={{ 
                            backgroundColor: 'white', 
                            borderRadius: '12px', 
                            overflow: 'hidden',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                        }}>
                            {/* Mobile Card View */}
                            <div style={{ display: 'block' }} className="d-md-none">
                                {recentReports.map(report => (
                                    <div key={report.id} style={{
                                        padding: '15px',
                                        borderBottom: '1px solid #f1f1f1',
                                        backgroundColor: 'white'
                                    }}>
                                        <div style={{ 
                                            display: 'flex', 
                                            justifyContent: 'space-between', 
                                            alignItems: 'flex-start',
                                            marginBottom: '10px'
                                        }}>
                                            <h5 style={{ 
                                                fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                                                fontWeight: '600',
                                                color: '#2c3e50',
                                                margin: 0,
                                                lineHeight: '1.2'
                                            }}>
                                                {report.name}
                                            </h5>
                                            <button style={{
                                                backgroundColor: '#007bff',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '6px',
                                                padding: '4px 12px',
                                                fontSize: '0.8rem'
                                            }}>
                                                View
                                            </button>
                                        </div>
                                        <div style={{ 
                                            display: 'grid', 
                                            gridTemplateColumns: '1fr 1fr', 
                                            gap: '8px',
                                            fontSize: 'clamp(0.75rem, 2vw, 0.85rem)'
                                        }}>
                                            <div><strong>Date:</strong> {report.date}</div>
                                            <div><strong>Type:</strong> {report.type}</div>
                                            <div>
                                                <strong>Status:</strong> 
                                                <span style={{
                                                    backgroundColor: report.status === 'Completed' ? '#28a745' : '#ffc107',
                                                    color: report.status === 'Completed' ? 'white' : '#212529',
                                                    padding: '2px 8px',
                                                    borderRadius: '12px',
                                                    fontSize: '0.7rem',
                                                    marginLeft: '5px'
                                                }}>
                                                    {report.status}
                                                </span>
                                            </div>
                                            <div>
                                                <strong>Priority:</strong> 
                                                <span style={{
                                                    backgroundColor: report.priority === 'urgent' ? '#dc3545' : 
                                                                   report.priority === 'high' ? '#ffc107' : '#6c757d',
                                                    color: report.priority === 'urgent' ? 'white' : 
                                                           report.priority === 'high' ? '#212529' : 'white',
                                                    padding: '2px 8px',
                                                    borderRadius: '12px',
                                                    fontSize: '0.7rem',
                                                    marginLeft: '5px',
                                                    textTransform: 'capitalize'
                                                }}>
                                                    {report.priority}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Desktop Table View */}
                            <div style={{ display: 'none' }} className="d-md-block">
                                <table style={{ 
                                    width: '100%', 
                                    borderCollapse: 'collapse',
                                    fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)'
                                }}>
                                    <thead style={{ backgroundColor: '#f8f9fa' }}>
                                        <tr>
                                            <th style={{ 
                                                border: 'none', 
                                                padding: '15px',
                                                textAlign: 'left',
                                                fontWeight: '600',
                                                color: '#2c3e50'
                                            }}>
                                                <i className="flaticon-medical-report" style={{ color: '#2196F3', marginRight: '8px' }}></i>
                                                Report Name
                                            </th>
                                            <th style={{ 
                                                border: 'none', 
                                                padding: '15px',
                                                textAlign: 'left',
                                                fontWeight: '600',
                                                color: '#2c3e50'
                                            }}>
                                                <i className="flaticon-calendar" style={{ color: '#4CAF50', marginRight: '8px' }}></i>
                                                Date
                                            </th>
                                            <th style={{ 
                                                border: 'none', 
                                                padding: '15px',
                                                textAlign: 'left',
                                                fontWeight: '600',
                                                color: '#2c3e50'
                                            }}>
                                                <i className="flaticon-category" style={{ color: '#FF9800', marginRight: '8px' }}></i>
                                                Type
                                            </th>
                                            <th style={{ 
                                                border: 'none', 
                                                padding: '15px',
                                                textAlign: 'left',
                                                fontWeight: '600',
                                                color: '#2c3e50'
                                            }}>
                                                <i className="flaticon-status" style={{ color: '#9C27B0', marginRight: '8px' }}></i>
                                                Status
                                            </th>
                                            <th style={{ 
                                                border: 'none', 
                                                padding: '15px',
                                                textAlign: 'left',
                                                fontWeight: '600',
                                                color: '#2c3e50'
                                            }}>
                                                <i className="flaticon-action" style={{ color: '#F44336', marginRight: '8px' }}></i>
                                                Priority
                                            </th>
                                            <th style={{ 
                                                border: 'none', 
                                                padding: '15px',
                                                textAlign: 'center',
                                                fontWeight: '600',
                                                color: '#2c3e50'
                                            }}>
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentReports.map(report => (
                                            <tr key={report.id} style={{ 
                                                borderBottom: '1px solid #f1f1f1',
                                                transition: 'background-color 0.2s'
                                            }}>
                                                <td style={{ padding: '15px', border: 'none' }}>{report.name}</td>
                                                <td style={{ padding: '15px', border: 'none' }}>{report.date}</td>
                                                <td style={{ padding: '15px', border: 'none' }}>{report.type}</td>
                                                <td style={{ padding: '15px', border: 'none' }}>
                                                    <span style={{
                                                        backgroundColor: report.status === 'Completed' ? '#28a745' : '#ffc107',
                                                        color: report.status === 'Completed' ? 'white' : '#212529',
                                                        padding: '4px 12px',
                                                        borderRadius: '20px',
                                                        fontSize: '0.8rem',
                                                        fontWeight: '500'
                                                    }}>
                                                        {report.status}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '15px', border: 'none' }}>
                                                    <span style={{
                                                        backgroundColor: report.priority === 'urgent' ? '#dc3545' : 
                                                                       report.priority === 'high' ? '#ffc107' : '#6c757d',
                                                        color: report.priority === 'urgent' ? 'white' : 
                                                               report.priority === 'high' ? '#212529' : 'white',
                                                        padding: '4px 12px',
                                                        borderRadius: '20px',
                                                        fontSize: '0.8rem',
                                                        fontWeight: '500',
                                                        textTransform: 'capitalize'
                                                    }}>
                                                        {report.priority}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '15px', border: 'none', textAlign: 'center' }}>
                                                    <button style={{
                                                        backgroundColor: '#007bff',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '6px',
                                                        padding: '6px 16px',
                                                        fontSize: '0.8rem',
                                                        cursor: 'pointer'
                                                    }}>
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case 'timeline':
                return (
                    <div style={{ marginBottom: '40px' }}>
                        <h3 style={{ 
                            color: '#2c3e50', 
                            fontWeight: '600', 
                            marginBottom: 'clamp(15px, 3vw, 30px)',
                            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                            padding: '0 clamp(5px, 1vw, 10px)',
                            textAlign: 'center'
                        }}>
                            Health Timeline
                        </h3>
                        <div style={{ 
                            padding: 'clamp(20px, 4vw, 40px)', 
                            backgroundColor: 'white', 
                            borderRadius: '12px',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                            textAlign: 'center',
                            minHeight: '200px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            <div style={{
                                fontSize: 'clamp(2rem, 5vw, 3rem)',
                                color: '#e0e0e0',
                                marginBottom: '15px'
                            }}>
                                <i className="flaticon-timeline"></i>
                            </div>
                            <p style={{ 
                                color: '#6c757d', 
                                fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                                margin: 0,
                                lineHeight: '1.5'
                            }}>
                                Timeline view will be implemented here
                            </p>
                            <p style={{ 
                                color: '#9e9e9e', 
                                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                                margin: '10px 0 0 0',
                                lineHeight: '1.4'
                            }}>
                                Track your health journey over time
                            </p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div style={{ 
            padding: 'clamp(15px, 3vw, 30px)', 
            backgroundColor: '#f8f9fa', 
            minHeight: '100vh',
            fontFamily: 'Arial, sans-serif',
            overflow: 'visible',
            maxWidth: '100%',
            boxSizing: 'border-box'
        }}>
            {/* Dashboard Header */}
            <div style={{ 
                marginBottom: '30px',
                textAlign: 'center',
                padding: '0 15px'
            }}>
                <h1 style={{ 
                    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', 
                    color: '#2c3e50', 
                    marginBottom: '10px',
                    fontWeight: '700',
                    lineHeight: '1.2'
                }}>
                    Health Dashboard
                </h1>
                <p style={{ 
                    fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', 
                    color: '#7f8c8d',
                    margin: '0',
                    lineHeight: '1.4'
                }}>
                    Apki health ki complete monitoring aur management
                </p>
            </div>

            {/* Navigation Tabs */}
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                marginBottom: 'clamp(20px, 4vw, 40px)',
                borderBottom: '2px solid #ecf0f1',
                flexWrap: 'wrap',
                gap: 'clamp(8px, 2vw, 15px)',
                padding: '0 clamp(10px, 2vw, 20px)',
                maxWidth: '100%',
                overflow: 'visible'
            }}>
                {navigationTabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '12px 20px',
                            border: 'none',
                            backgroundColor: activeTab === tab.id ? '#3498db' : 'transparent',
                            color: activeTab === tab.id ? 'white' : '#7f8c8d',
                            borderRadius: '8px 8px 0 0',
                            cursor: 'pointer',
                            fontSize: 'clamp(0.8rem, 2vw, 1rem)',
                            fontWeight: '600',
                            transition: 'all 0.3s ease',
                            borderBottom: activeTab === tab.id ? '3px solid #2980b9' : '3px solid transparent',
                            whiteSpace: 'nowrap',
                            minWidth: 'fit-content'
                        }}
                    >
                        <span style={{ marginRight: '5px' }}>{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div style={{ 
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: 'clamp(15px, 3vw, 30px)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                minHeight: '400px',
                margin: '0 clamp(10px, 2vw, 20px)',
                overflow: 'visible',
                maxWidth: 'calc(100% - clamp(20px, 4vw, 40px))',
                boxSizing: 'border-box'
            }}>
                {renderTabContent()}
            </div>
        </div>
    );
};

export default Dashboard;