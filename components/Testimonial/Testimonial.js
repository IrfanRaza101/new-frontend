import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Img1 from '/public/images/testimonial/healthmate-testimonial-1.svg'
import Img2 from '/public/images/testimonial/healthmate-testimonial-2.svg'
import Img3 from '/public/images/testimonial/healthmate-testimonial-3.svg'
import SectionTitle from '../SectionTitle/SectionTitle';
import Image from 'next/image';


const testimonials = [
    {
        id: '01',
        img: Img1,
        Des: "HealthMate's AI analysis saved me so much time! I uploaded my blood test results and got instant, detailed insights with recommendations. The accuracy is incredible and helped me understand my health better than ever before.",
        title: 'Sarah Mitchell',
        sub: "Patient, HealthMate User",
    },
    {
            id: '02',
            img: Img2,
            Des: "As a busy professional, HealthMate has been a game-changer. The AI quickly analyzed my medical reports and provided clear explanations I could understand. It's like having a medical expert available 24/7!",
            title: 'Dr. Emily Chen',
            sub: "Medical Professional",
        },
    {
            id: '03',
            img: Img3,
            Des: "HealthMate's neural network analysis of my brain scans was remarkably accurate. The detailed insights and early detection capabilities have revolutionized how I approach patient care. Highly recommended for medical professionals!",
            title: 'Dr. Michael Rodriguez',
            sub: "Neurologist & AI Researcher",
        },


]




const Testimonial = (props) => {

    const settings = {
        dots: false,
        autoplay: true,
        infinite: true,
        arrows: false,
        speed: 300,
        slidesToShow: 2,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 1,
                    dots: true,
                }
            },

        ]
    };


    return (

        <section className={"" + props.tClass}>
            <div className="container">
                <div className="row justify-content-left">
                    <div className="col-12">
                        <SectionTitle title='Testimonial' subtitle="Our Patients Say About Us" />
                    </div>
                </div>
                <div className="row testimonial_slider">
                    <Slider {...settings}>
                        {testimonials.map((testitem, titem) => (
                            <div className="testimonial_card" key={titem}>
                                <div className="icon">
                                    <i className="flaticon-quote"></i>
                                </div>
                                <ul>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                    <li><i className="flaticon-star"></i></li>
                                </ul>
                                <p>{testitem.Des}</p>
                                <div className="ath">
                                    <div className="image">
                                        <Image src={testitem.img} alt="" />
                                    </div>
                                    <div className="text">
                                        <h3>{testitem.title}</h3>
                                        <span>{testitem.sub}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
}

export default Testimonial;







