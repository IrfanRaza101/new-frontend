import React from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

/* image */
import Pross1 from '/public/images/work/healthmate-upload.svg'
import Pross2 from '/public/images/work/healthmate-ai-process.svg'
import Pross3 from '/public/images/work/healthmate-analysis.svg'
import Pross4 from '/public/images/work/healthmate-insights.svg'
import Shape from '/public/images/work/shape.svg'
import Image from 'next/image';

const ProcessSection = (props) => {
    return (
        <section className={"" + props.hclass}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-9 col-12">
                        <SectionTitle title={'How HealthMate Works'} subtitle={'AI-Powered Medical Analysis Process'}/>
                    </div>
                </div>
                <div className="work_wrapper">
                    <div className="row">
                        <div className="col-xl-3 col-lg-6 col-md-6 col-12">
                            <div className="work_card">
                                <div className="image">
                                    <Image src={Pross1} alt="" />
                                        <span className="number">01</span>
                                </div>
                                <div className="text">
                                    <h3>Upload Report</h3>
                                    <p>Simply upload your medical report or test results to our secure platform for AI analysis.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6 col-12">
                            <div className="work_card">
                                <div className="image">
                                    <Image src={Pross2} alt="" />
                                        <span className="number">02</span>
                                </div>
                                <div className="text">
                                    <h3>AI Processing</h3>
                                    <p>Our advanced AI technology analyzes your medical data and identifies key health indicators.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6 col-12">
                            <div className="work_card">
                                <div className="image">
                                    <Image src={Pross3} alt="" />
                                        <span className="number">03</span>
                                </div>
                                <div className="text">
                                    <h3>Get Analysis</h3>
                                    <p>Receive detailed analysis results with clear explanations of your health condition and findings.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6 col-12">
                            <div className="work_card">
                                <div className="image">
                                    <Image src={Pross4} alt="" />
                                        <span className="number">04</span>
                                </div>
                                <div className="text">
                                    <h3>Get Insights</h3>
                                    <p>Access personalized health insights and recommendations for better health management.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="shape">
                        <Image src={Shape} alt="" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;