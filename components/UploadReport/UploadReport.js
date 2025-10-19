import React, { useState, useRef } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

const UploadReport = ({ hclass }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadComplete, setUploadComplete] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setUploadComplete(false);
        }
    };

    const simulateUpload = () => {
        setIsUploading(true);
        setUploadProgress(0);
        
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    setUploadComplete(true);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0]);
            setUploadComplete(false);
        }
    };

    const fileInputRef = useRef(null);
    const [uploadedFiles, setUploadedFiles] = useState([]);

    const onButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setUploadComplete(false);
        }
    };

    const removeFile = (fileId) => {
        setUploadedFiles(prevFiles => prevFiles.filter(file => file.id !== fileId));
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };



    return (
        <section className={`${hclass} section-padding`}>
            <div className="container">
                <div className="wrapper">
                    <div className="row justify-content-center">
                        <div className="col-lg-9 col-12">
                            <SectionTitle title={"Upload Medical Report"} subtitle={"Get AI-Powered Analysis"} />
                        </div>
                    </div>
                    
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-12">
                            <div className="service_card" style={{ padding: '40px' }}>
                            <div
                                style={{
                                    border: dragActive ? '3px dashed #2c5aa0' : '3px dashed #dee2e6',
                                    borderRadius: '15px',
                                    padding: '60px 40px',
                                    textAlign: 'center',
                                    backgroundColor: dragActive ? '#f8f9ff' : 'white',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    marginBottom: '40px',
                                    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                                }}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={onButtonClick}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple={false}
                                    style={{ display: 'none' }}
                                    onChange={handleChange}
                                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                />
                                
                                <div style={{ fontSize: '4rem', color: '#2c5aa0', marginBottom: '20px' }}>
                                    <i className="flaticon-medical-report" style={{ fontSize: '4rem' }}></i>
                                </div>
                                
                                <h3 style={{ color: '#2c3e50', marginBottom: '15px', fontSize: '1.8rem' }}>
                                    {dragActive ? 'Drop your file here' : 'Drag & Drop your medical report'}
                                </h3>
                                
                                <p style={{ color: '#6c757d', marginBottom: '25px', fontSize: '1.1rem' }}>
                                    or click to browse files from your device
                                </p>
                                
                                <button className="theme-btn" style={{ marginBottom: '20px' }}>
                                    Choose File
                                </button>
                                
                                <p style={{ color: '#6c757d', marginTop: '20px', fontSize: '0.9rem' }}>
                                    Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 10MB)
                                </p>
                            </div>

                            {/* Upload Progress */}
                            {isUploading && (
                                <div style={{
                                    backgroundColor: 'white',
                                    padding: '30px',
                                    borderRadius: '15px',
                                    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                    marginBottom: '30px',
                                    border: '1px solid #e9ecef'
                                }}>
                                    <h4 style={{ color: '#2c3e50', marginBottom: '20px', textAlign: 'center' }}>
                                        <i className="flaticon-loading" style={{ marginRight: '10px' }}></i>
                                        Uploading Report...
                                    </h4>
                                    <div style={{
                                        width: '100%',
                                        height: '12px',
                                        backgroundColor: '#e9ecef',
                                        borderRadius: '6px',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{
                                            width: `${uploadProgress}%`,
                                            height: '100%',
                                            background: 'linear-gradient(90deg, #2c5aa0, #007bff)',
                                            transition: 'width 0.3s ease'
                                        }}></div>
                                    </div>
                                    <p style={{ color: '#6c757d', marginTop: '15px', textAlign: 'center', fontSize: '1rem' }}>
                                        {uploadProgress}% Complete
                                    </p>
                                </div>
                            )}

                            {/* Uploaded Files */}
                            {uploadedFiles.length > 0 && (
                                <div style={{
                                    backgroundColor: 'white',
                                    padding: '30px',
                                    borderRadius: '15px',
                                    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                    border: '1px solid #e9ecef'
                                }}>
                                    <h4 style={{ color: '#2c3e50', marginBottom: '25px', textAlign: 'center' }}>
                                        <i className="flaticon-medical-history" style={{ marginRight: '10px' }}></i>
                                        Uploaded Files
                                    </h4>
                                    {uploadedFiles.map((file) => (
                                        <div key={file.id} style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '20px',
                                            backgroundColor: '#f8f9fa',
                                            borderRadius: '10px',
                                            marginBottom: '15px',
                                            border: '1px solid #e9ecef'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <div style={{ fontSize: '2.5rem', marginRight: '20px', color: '#2c5aa0' }}>
                                                    <i className="flaticon-medical-report"></i>
                                                </div>
                                                <div>
                                                    <h6 style={{ margin: 0, color: '#2c3e50', fontSize: '1.1rem', fontWeight: '600' }}>
                                                        {file.name}
                                                    </h6>
                                                    <p style={{ margin: 0, color: '#6c757d', fontSize: '0.9rem' }}>
                                                        {formatFileSize(file.size)} • Uploaded on {file.uploadDate}
                                                    </p>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <button className="theme-btn" style={{ 
                                                    padding: '10px 20px', 
                                                    fontSize: '0.9rem',
                                                    backgroundColor: '#28a745',
                                                    borderColor: '#28a745'
                                                }}>
                                                    <i className="flaticon-analysis" style={{ marginRight: '5px' }}></i>
                                                    Analyze
                                                </button>
                                                <button
                                                    onClick={() => removeFile(file.id)}
                                                    className="theme-btn"
                                                    style={{
                                                        padding: '10px 20px',
                                                        fontSize: '0.9rem',
                                                        backgroundColor: '#dc3545',
                                                        borderColor: '#dc3545'
                                                    }}
                                                >
                                                    <i className="flaticon-delete" style={{ marginRight: '5px' }}></i>
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    <div style={{ textAlign: 'center', marginTop: '30px' }}>
                                        <button className="theme-btn" style={{ 
                                            backgroundColor: '#17a2b8',
                                            borderColor: '#17a2b8'
                                        }}>
                                            <i className="flaticon-medical-history" style={{ marginRight: '8px' }}></i>
                                            View All Reports
                                        </button>
                                    </div>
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

export default UploadReport;