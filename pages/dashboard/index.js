import React, { Fragment } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Dashboard from '../../components/Dashboard/Dashboard';
import UploadReport from '../../components/UploadReport/UploadReport';
import ManualVitals from '../../components/ManualVitals/ManualVitals';
import ViewReport from '../../components/ViewReport/ViewReport';
import TimelineView from '../../components/TimelineView/TimelineView';
import Footer from '../../components/Footer/Footer';
import Scrollbar from '../../components/Scrollbar/scrollbar';
import Logo from '/public/images/logo-2.svg';

const DashboardPage = () => {
    return (
        <Fragment>
            <Navbar hclass={'wpo-site-header wpo-site-header-s2'} Logo={Logo} />
            
            {/* Dashboard Hero Section */}
            <section className="wpo-page-title" style={{
                background: 'linear-gradient(135deg, #2c5aa0 0%, #1e3a8a 100%)',
                padding: '120px 0 80px',
                position: 'relative'
            }}>
                <div className="container">
                    <div className="row">
                        <div className="col col-xs-12">
                            <div className="wpo-breadcumb-wrap" style={{ textAlign: 'center' }}>
                                <h2 style={{ 
                                    color: 'white', 
                                    fontSize: '48px', 
                                    fontWeight: '700',
                                    marginBottom: '15px',
                                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                                }}>
                                    Health Dashboard
                                </h2>
                                <p style={{ 
                                    color: 'rgba(255,255,255,0.9)', 
                                    fontSize: '18px',
                                    marginBottom: '0',
                                    maxWidth: '600px',
                                    margin: '0 auto'
                                }}>
                                    Manage your health records, upload reports, track vitals, and get AI-powered insights
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Decorative Elements */}
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    width: '100px',
                    height: '100px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    opacity: '0.5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <i className="flaticon-stethoscope" style={{ 
                        fontSize: '40px', 
                        color: 'rgba(255,255,255,0.8)' 
                    }}></i>
                </div>
                <div style={{
                    position: 'absolute',
                    bottom: '30px',
                    left: '30px',
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    opacity: '0.3',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <i className="flaticon-heart-rate" style={{ 
                        fontSize: '24px', 
                        color: 'rgba(255,255,255,0.8)' 
                    }}></i>
                </div>
            </section>

            {/* Health Management Dashboard Sections */}
            <Dashboard hclass={'dashboard_section section-padding'} />
            <UploadReport hclass={'upload_section section-padding'} />
            <ManualVitals hclass={'vitals_section section-padding'} />
            <ViewReport hclass={'view_report_section section-padding'} />
            <TimelineView hclass={'timeline_section section-padding'} />
            
            <Footer hclass={'wpo-site-footer'} />
            <Scrollbar />
        </Fragment>
    );
};

export default DashboardPage;
