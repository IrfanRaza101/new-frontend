import React from 'react';

import Ab2 from '/public/images/healthmate-about.svg'
import Ab1 from '/public/images/healthmate-signature.svg'
import Image from 'next/image';

const aboutS3 = () => {
    return (
        <section className="about_section_s3 pt-0">
            <div className="container">
                <div className="wrapper">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-12 order-2 order-lg-1">
                            <div className="content">
                                <h2>About HealthMate</h2>
                                <h3>AI-Powered Medical Report Analysis for Better Health Understanding</h3>
                                <p>HealthMate revolutionizes healthcare by using advanced artificial intelligence to analyze medical reports and provide clear, understandable explanations to patients. Our AI technology breaks down complex medical terminology and helps users understand their health conditions, test results, and treatment recommendations in simple, easy-to-understand language.</p>
                                <p>With HealthMate, you no longer need to worry about confusing medical jargon. Our intelligent system identifies potential health issues, explains what they mean, and provides actionable insights to help you make informed decisions about your health and wellness journey.</p>
                                <div className="ceo">
                                    <div>
                                        <h4>Dr. Sarah Ahmed</h4>
                                        <span>CEO & Founder of HealthMate</span>
                                    </div>
                                    <div>
                                        <Image src={Ab1} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-12 order-1 order-lg-2">
                            <div className="about_left">
                                <Image src={Ab2} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default aboutS3;