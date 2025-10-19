
import React, { useState } from 'react';

const AppointmentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        reportType: '',
        analysisType: '',
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        validate({ [name]: value });
    };

    const validate = (fieldValues = formData) => {
        let tempErrors = { ...errors };

        if ('name' in fieldValues)
            tempErrors.name = fieldValues.name ? '' : 'Name is required';
        if ('email' in fieldValues) {
            tempErrors.email = fieldValues.email ? '' : 'Email is required';
            if (fieldValues.email)
                tempErrors.email = /\S+@\S+\.\S+/.test(fieldValues.email)
                    ? ''
                    : 'Email address is invalid';
        }
        if ('reportType' in fieldValues)
            tempErrors.reportType = fieldValues.reportType
                ? ''
                : 'Report type is required';
        if ('analysisType' in fieldValues)
            tempErrors.analysisType = fieldValues.analysisType ? '' : 'Analysis type is required';

        setErrors(tempErrors);

        if (fieldValues === formData)
            return Object.values(tempErrors).every((x) => x === '');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(false);
        setSubmissionError(null);
        if (validate()) {
            setIsSubmitting(true);
            setTimeout(() => {
                if (Math.random() > 0.5) {
                    setSubmitted(true);
                    setIsSubmitting(false);
                    handleReset();
                } else {
                    setSubmissionError('Submission failed. Please try again.');
                    setIsSubmitting(false);
                }
            }, 2000);
        }
    };

    const handleReset = () => {
        setFormData({
            name: '',
            email: '',
            reportType: '',
            analysisType: '',
        });
        setErrors({});
        setSubmitted(false);
        setSubmissionError(null);
    };


    return (
        <form onSubmit={handleSubmit}>
            <div className="wrapper">
                <h3>Request AI Analysis</h3>
                <div className="form_item">
                    <label>Your Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="form_control"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={() => validate({ name: formData.name })}
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                </div>
                <div className="form_item">
                    <label>Your Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="form_control"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => validate({ email: formData.email })}
                    />
                    {errors.email && <p className="error">{errors.email}</p>}
                </div>
                <div className="form_item">
                    <label>Report Type</label>
                    <select
                        name="reportType"
                        className="form_control"
                        value={formData.reportType}
                        onChange={handleChange}
                        onBlur={() => validate({ reportType: formData.reportType })}
                    >
                        <option value="">Select Report Type</option>
                        <option value="blood-test">Blood Test Results</option>
                        <option value="radiology">Radiology Reports</option>
                        <option value="pathology">Pathology Reports</option>
                        <option value="cardiology">Cardiology Reports</option>
                        <option value="general">General Medical Reports</option>
                    </select>
                    {errors.reportType && <p className="error">{errors.reportType}</p>}
                </div>
                <div className="form_item">
                    <label>Analysis Type</label>
                    <select
                        name="analysisType"
                        className="form_control"
                        value={formData.analysisType}
                        onChange={handleChange}
                        onBlur={() => validate({ analysisType: formData.analysisType })}
                    >
                        <option value="">Select Analysis Type</option>
                        <option value="basic">Basic Analysis</option>
                        <option value="detailed">Detailed Analysis</option>
                        <option value="comprehensive">Comprehensive Analysis</option>
                        <option value="urgent">Urgent Analysis</option>
                    </select>
                    {errors.analysisType && <p className="error">{errors.analysisType}</p>}
                </div>
                <div className="form_item">
                    <input className="form_btn" type="submit" value="Submit for Analysis" disabled={isSubmitting} />
                </div>
                {isSubmitting && <div className="loading_message">Submitting...</div>}
                {submitted && <div className="success_message">Form submitted successfully!</div>}
                {submissionError && <div className="error_message">{submissionError}</div>}
            </div>
        </form>
    );
};

export default AppointmentForm;