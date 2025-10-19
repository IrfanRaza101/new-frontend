import React, { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

const ManualVitals = ({ hclass }) => {
    const [vitalsData, setVitalsData] = useState({
        date: '',
        time: '',
        bloodPressureSystolic: '',
        bloodPressureDiastolic: '',
        heartRate: '',
        temperature: '',
        weight: '',
        height: '',
        oxygenSaturation: '',
        bloodSugar: '',
        notes: ''
    });

    const [showSuccess, setShowSuccess] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setVitalsData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const calculateBMI = () => {
        if (vitalsData.weight && vitalsData.height) {
            const heightInMeters = vitalsData.height / 100;
            const bmi = (vitalsData.weight / (heightInMeters * heightInMeters)).toFixed(1);
            return bmi;
        }
        return null;
    };

    const getBMICategory = (bmi) => {
        if (bmi < 18.5) return { category: 'Underweight', color: '#17a2b8' };
        if (bmi < 25) return { category: 'Normal', color: '#28a745' };
        if (bmi < 30) return { category: 'Overweight', color: '#ffc107' };
        return { category: 'Obese', color: '#dc3545' };
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Create new vital record
        const newVital = {
            id: Date.now(),
            ...vitalsData,
            bmi: calculateBMI(),
            timestamp: new Date().toISOString()
        };

        // Add to saved vitals
        setSavedVitals(prev => [newVital, ...prev]);
        
        // Show success message
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);

        // Reset form (keep date and time)
        setVitalsData({
            bloodPressureSystolic: '',
            bloodPressureDiastolic: '',
            bloodSugar: '',
            bloodSugarType: 'fasting',
            weight: '',
            height: '',
            temperature: '',
            heartRate: '',
            oxygenSaturation: '',
            notes: '',
            recordedDate: vitalsData.recordedDate,
            recordedTime: vitalsData.recordedTime
        });

        console.log('Vitals saved:', newVital);
    };

    const bmi = calculateBMI();
    const bmiInfo = bmi ? getBMICategory(parseFloat(bmi)) : null;

    return (
        <section className={`${hclass}`} style={{ backgroundColor: '#f8f9fa', padding: '80px 0' }}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-title text-center">
                            <h2 style={{ color: '#2c5aa0', marginBottom: '20px' }}>Add Manual Vitals</h2>
                            <p style={{ color: '#666', marginBottom: '60px' }}>
                                Apne daily health vitals record karein aur track rakhen
                            </p>
                        </div>
                    </div>
                </div>

                {/* Success Message */}
                {showSuccess && (
                    <div className="row">
                        <div className="col-lg-12">
                            <div style={{
                                backgroundColor: '#d4edda',
                                color: '#155724',
                                padding: '15px',
                                borderRadius: '10px',
                                textAlign: 'center',
                                marginBottom: '30px',
                                border: '1px solid #c3e6cb'
                            }}>
                                ✅ Vitals successfully recorded!
                            </div>
                        </div>
                    </div>
                )}

                <div className="row">
                    {/* Vitals Input Form */}
                    <div className="col-lg-8">
                        <div className="vitals-form-container" style={{
                            backgroundColor: 'white',
                            borderRadius: '20px',
                            padding: 'clamp(20px, 4vw, 40px)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            margin: '0 auto',
                            maxWidth: '100%',
                            boxSizing: 'border-box'
                        }}>
                            <form onSubmit={handleSubmit}>
                                {/* Date and Time */}
                                <div className="row" style={{ marginBottom: 'clamp(20px, 4vw, 30px)' }}>
                                    <div className="col-md-6">
                                        <label style={{ 
                                            display: 'block', 
                                            marginBottom: 'clamp(6px, 1.5vw, 10px)', 
                                            fontWeight: '600', 
                                            color: '#333',
                                            fontSize: 'clamp(14px, 2vw, 16px)'
                                        }}>
                                            📅 Date
                                        </label>
                                        <input
                                            type="date"
                                            name="recordedDate"
                                            value={vitalsData.recordedDate}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: 'clamp(10px, 2vw, 15px)',
                                                border: '2px solid #e9ecef',
                                                borderRadius: '10px',
                                                fontSize: 'clamp(14px, 2vw, 16px)',
                                                transition: 'all 0.3s ease',
                                                boxSizing: 'border-box'
                                            }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label style={{ 
                                            display: 'block', 
                                            marginBottom: '8px', 
                                            fontWeight: '600', 
                                            color: '#333' 
                                        }}>
                                            🕐 Time
                                        </label>
                                        <input
                                            type="time"
                                            name="recordedTime"
                                            value={vitalsData.recordedTime}
                                            onChange={handleInputChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                border: '2px solid #e9ecef',
                                                borderRadius: '10px',
                                                fontSize: '16px'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Blood Pressure */}
                                <div style={{ marginBottom: 'clamp(20px, 4vw, 30px)' }}>
                                    <label style={{ 
                                        display: 'block', 
                                        marginBottom: '15px', 
                                        fontWeight: '600', 
                                        color: '#333',
                                        fontSize: '18px'
                                    }}>
                                        🩺 Blood Pressure (mmHg)
                                    </label>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <input
                                                type="number"
                                                name="bloodPressureSystolic"
                                                value={vitalsData.bloodPressureSystolic}
                                                onChange={handleInputChange}
                                                placeholder="Systolic (e.g., 120)"
                                                min="70"
                                                max="250"
                                                style={{
                                                    width: '100%',
                                                    padding: '12px 15px',
                                                    border: '2px solid #e9ecef',
                                                    borderRadius: '10px',
                                                    fontSize: '16px'
                                                }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <input
                                                type="number"
                                                name="bloodPressureDiastolic"
                                                value={vitalsData.bloodPressureDiastolic}
                                                onChange={handleInputChange}
                                                placeholder="Diastolic (e.g., 80)"
                                                min="40"
                                                max="150"
                                                style={{
                                                    width: '100%',
                                                    padding: '12px 15px',
                                                    border: '2px solid #e9ecef',
                                                    borderRadius: '10px',
                                                    fontSize: '16px'
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Blood Sugar */}
                                <div style={{ marginBottom: 'clamp(20px, 4vw, 30px)' }}>
                                    <label style={{ 
                                        display: 'block', 
                                        marginBottom: '15px', 
                                        fontWeight: '600', 
                                        color: '#333',
                                        fontSize: '18px'
                                    }}>
                                        🍯 Blood Sugar (mg/dL)
                                    </label>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <input
                                                type="number"
                                                name="bloodSugar"
                                                value={vitalsData.bloodSugar}
                                                onChange={handleInputChange}
                                                placeholder="e.g., 95"
                                                min="50"
                                                max="500"
                                                style={{
                                                    width: '100%',
                                                    padding: '12px 15px',
                                                    border: '2px solid #e9ecef',
                                                    borderRadius: '10px',
                                                    fontSize: '16px'
                                                }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <select
                                                name="bloodSugarType"
                                                value={vitalsData.bloodSugarType}
                                                onChange={handleInputChange}
                                                style={{
                                                    width: '100%',
                                                    padding: '12px 15px',
                                                    border: '2px solid #e9ecef',
                                                    borderRadius: '10px',
                                                    fontSize: '16px',
                                                    backgroundColor: 'white'
                                                }}
                                            >
                                                <option value="fasting">Fasting</option>
                                                <option value="random">Random</option>
                                                <option value="post-meal">Post Meal</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Weight and Height */}
                                <div className="row" style={{ marginBottom: 'clamp(20px, 4vw, 30px)' }}>
                                    <div className="col-md-6">
                                        <label style={{ 
                                            display: 'block', 
                                            marginBottom: '8px', 
                                            fontWeight: '600', 
                                            color: '#333' 
                                        }}>
                                            ⚖️ Weight (kg)
                                        </label>
                                        <input
                                            type="number"
                                            name="weight"
                                            value={vitalsData.weight}
                                            onChange={handleInputChange}
                                            placeholder="e.g., 70"
                                            min="20"
                                            max="300"
                                            step="0.1"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                border: '2px solid #e9ecef',
                                                borderRadius: '10px',
                                                fontSize: '16px'
                                            }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label style={{ 
                                            display: 'block', 
                                            marginBottom: '8px', 
                                            fontWeight: '600', 
                                            color: '#333' 
                                        }}>
                                            📏 Height (cm)
                                        </label>
                                        <input
                                            type="number"
                                            name="height"
                                            value={vitalsData.height}
                                            onChange={handleInputChange}
                                            placeholder="e.g., 175"
                                            min="100"
                                            max="250"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                border: '2px solid #e9ecef',
                                                borderRadius: '10px',
                                                fontSize: '16px'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Other Vitals */}
                                <div className="row" style={{ marginBottom: 'clamp(20px, 4vw, 30px)' }}>
                                    <div className="col-md-6">
                                        <label style={{ 
                                            display: 'block', 
                                            marginBottom: 'clamp(6px, 1.5vw, 10px)', 
                                            fontWeight: '600', 
                                            color: '#333',
                                            fontSize: 'clamp(14px, 2vw, 16px)'
                                        }}>
                                            🌡️ Temperature (°F)
                                        </label>
                                        <input
                                            type="number"
                                            name="temperature"
                                            value={vitalsData.temperature}
                                            onChange={handleInputChange}
                                            placeholder="e.g., 98.6"
                                            min="95"
                                            max="110"
                                            step="0.1"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                border: '2px solid #e9ecef',
                                                borderRadius: '10px',
                                                fontSize: '16px'
                                            }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label style={{ 
                                            display: 'block', 
                                            marginBottom: 'clamp(6px, 1.5vw, 10px)', 
                                            fontWeight: '600', 
                                            color: '#333',
                                            fontSize: 'clamp(14px, 2vw, 16px)'
                                        }}>
                                            💓 Heart Rate (bpm)
                                        </label>
                                        <input
                                            type="number"
                                            name="heartRate"
                                            value={vitalsData.heartRate}
                                            onChange={handleInputChange}
                                            placeholder="e.g., 72"
                                            min="40"
                                            max="200"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                border: '2px solid #e9ecef',
                                                borderRadius: '10px',
                                                fontSize: '16px'
                                            }}
                                        />
                                    </div>

                                </div>

                                {/* Notes */}
                                <div style={{ marginBottom: 'clamp(20px, 4vw, 30px)' }}>
                                    <label style={{ 
                                        display: 'block', 
                                        marginBottom: '8px', 
                                        fontWeight: '600', 
                                        color: '#333' 
                                    }}>
                                        📝 Notes
                                    </label>
                                    <textarea
                                        name="notes"
                                        value={vitalsData.notes}
                                        onChange={handleInputChange}
                                        placeholder="Koi additional notes ya symptoms..."
                                        rows="3"
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            border: '2px solid #e9ecef',
                                            borderRadius: '10px',
                                            fontSize: '16px',
                                            resize: 'vertical'
                                        }}
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="row">
                                    <div className="col-12 text-center" style={{ marginTop: 'clamp(15px, 3vw, 25px)' }}>
                                        <button 
                                            type="submit" 
                                            className="theme-btn"
                                            style={{
                                                padding: 'clamp(12px, 2vw, 18px) clamp(25px, 4vw, 40px)',
                                                fontSize: 'clamp(14px, 2vw, 18px)',
                                                borderRadius: '12px',
                                                minWidth: '200px',
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            <i className="flaticon-heart-rate me-2"></i>
                                            Record Vitals
                                        </button>
                                    </div>
                                </div>

                                {/* BMI Display */}
                                {bmi && (
                                    <div className="row" style={{ marginTop: 'clamp(20px, 4vw, 30px)' }}>
                                        <div className="col-12">
                                            <div 
                                                className="bmi-result p-3 bg-info text-white rounded text-center"
                                                style={{
                                                    borderRadius: '12px',
                                                    padding: 'clamp(15px, 3vw, 25px)',
                                                    backgroundColor: bmiInfo.color
                                                }}
                                            >
                                                <h5 
                                                    className="mb-1"
                                                    style={{ 
                                                        fontSize: 'clamp(16px, 2.5vw, 20px)',
                                                        marginBottom: 'clamp(8px, 2vw, 12px)'
                                                    }}
                                                >
                                                    📊 Your BMI: {bmi}
                                                </h5>
                                                <p 
                                                    className="mb-0"
                                                    style={{ 
                                                        fontSize: 'clamp(14px, 2vw, 16px)',
                                                        fontWeight: '500'
                                                    }}
                                                >
                                                    {bmiInfo.category}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* BMI Calculator & Quick Stats */}
                    <div className="col-lg-4">
                        {/* BMI Calculator */}
                        {bmi && (
                            <div className="bmi-card" style={{
                                backgroundColor: 'white',
                                borderRadius: '15px',
                                padding: '25px',
                                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                                marginBottom: '20px'
                            }}>
                                <h5 style={{ color: '#2c5aa0', textAlign: 'center', marginBottom: '20px' }}>
                                    📊 BMI Calculator
                                </h5>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ 
                                        fontSize: '2.5rem', 
                                        fontWeight: 'bold', 
                                        color: bmiInfo.color,
                                        marginBottom: '10px'
                                    }}>
                                        {bmi}
                                    </div>
                                    <div style={{ 
                                        padding: '8px 16px',
                                        backgroundColor: bmiInfo.color,
                                        color: 'white',
                                        borderRadius: '20px',
                                        fontSize: '14px',
                                        fontWeight: '600'
                                    }}>
                                        {bmiInfo.category}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Quick Tips */}
                        <div className="tips-card" style={{
                            backgroundColor: 'white',
                            borderRadius: '15px',
                            padding: '25px',
                            boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                        }}>
                            <h5 style={{ color: '#2c5aa0', textAlign: 'center', marginBottom: '20px' }}>
                                💡 Health Tips
                            </h5>
                            <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                                <li style={{ marginBottom: '15px', color: '#666' }}>
                                    🌅 Morning mein vitals check karein
                                </li>
                                <li style={{ marginBottom: '15px', color: '#666' }}>
                                    💧 Proper hydration maintain rakhen
                                </li>
                                <li style={{ marginBottom: '15px', color: '#666' }}>
                                    🏃‍♂️ Regular exercise zaruri hai
                                </li>
                                <li style={{ marginBottom: '15px', color: '#666' }}>
                                    😴 7-8 hours ki neend lein
                                </li>
                                <li style={{ color: '#666' }}>
                                    🥗 Balanced diet follow karein
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ManualVitals;