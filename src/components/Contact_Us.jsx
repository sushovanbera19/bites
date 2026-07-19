import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // AOS CSS for animations
import '../../public/styles/ContactUsPage.css';
import Heading from './layout/heading';

const Contact = () => {
    // AOS Initialization
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 50, // जब तत्व 50px ऊपर हो, तभी एनीमेशन शुरू करें
        });
        AOS.refresh();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! (Simulated)');
    };

    return (
        <div className="contact-us-container">

            {/* --- Header Section (AOS for Breadcrumb/Title, if needed) --- */}
            <header className="page-header">
                <div className="header-content" data-aos="fade-down"> {/* Header content fade-down */}
                    <Heading text="Contact Us" />
                    <p className="breadcrumb">
                        Home / **Contact**
                    </p>
                </div>
                <div className="header-background-overlay"></div>
            </header>

            {/* --- Main Content Section (Form and Info) --- */}
            <main className="main-content-section">
                <div className="contact-grid">

                    {/* 1. Contact Form Section: Slide in from Left */}
                    <div className="contact-form-card" data-aos="fade-right">
                        <h2 data-aos="fade-up" data-aos-delay="100">Contact Us</h2>
                        <h3 data-aos="fade-up" data-aos-delay="200">Get In Touch</h3>
                        <form onSubmit={handleSubmit}>
                            {/* Form inputs with sequential delay */}
                            <div className="form-group" data-aos="fade-up" data-aos-delay="300">
                                <input type="text" placeholder="Your Name..." required />
                            </div>
                            <div className="form-group" data-aos="fade-up" data-aos-delay="400">
                                <input type="email" placeholder="example@yourmail.com" required />
                            </div>
                            <div className="form-group" data-aos="fade-up" data-aos-delay="500">
                                <input type="text" placeholder="Title..." />
                            </div>
                            <div className="form-group" data-aos="fade-up" data-aos-delay="600">
                                <textarea rows="5" placeholder="Type Here..."></textarea>
                            </div>
                            <button type="submit" className="send-button" data-aos="zoom-in" data-aos-delay="700">
                                Send Now
                            </button>
                        </form>
                    </div>

                    {/* 2. Contact Details and Map Section: Slide in from Right */}
                    <div className="contact-info-map" data-aos="fade-left">
                        <p className="description-text" data-aos="fade-up" data-aos-delay="100">
                            In tempus nisl turpis, at ultricies dui eleifend a. Quisque et quam vel nunc consectetur pharetra euismod et elit. Morbi nibh tortor, ullamcorper id purus eu, rhoncus consequat velit.
                        </p>


                        <div className="details-grid">

                            <div className="detail-item" data-aos="fade-up" data-aos-delay="200">
                                <div className="icon">📞</div>
                                <h4>Phone Number</h4>
                                <p>+6282 4032 567</p>
                            </div>

                            <div className="detail-item" data-aos="fade-up" data-aos-delay="300">
                                <div className="icon">✉️</div>
                                <h4>Email Address</h4>
                                <p>Example@Email.com</p>
                            </div>

                            <div className="detail-item" data-aos="fade-up" data-aos-delay="400">
                                <div className="icon">💬</div>
                                <h4>Whatsapp</h4>
                                <p>082-245-7253</p>
                            </div>

                            <div className="detail-item" data-aos="fade-up" data-aos-delay="500">
                                <div className="icon">🏢</div>
                                <h4>Our Office</h4>
                                <p>2443 Oak Ridge Omaha, QA 45065</p>
                            </div>
                        </div>


                        <div className="map-placeholder" data-aos="zoom-in" data-aos-delay="600">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3056.24823193247!2d-96.027063!3d41.258925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8793910c2c2f42f7%3A0x6283b5d2595f9c1b!2s2443%20Oak%20Ridge%20Dr%2C%20Omaha%2C%20NE%2068130%2C%20USA!5e0!3m2!1sen!2sin!4v1703957822987!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Office Location"
                            ></iframe>
                        </div>
                    </div>

                </div>
            </main>

            {/* --- Call to Action / Hire Us Section --- */}
            <section className="hire-us-section" data-aos="fade-up">
                <div className="hire-us-overlay"></div>
                <div className="hire-us-content">
                    <p className="subtitle" data-aos="fade-up" data-aos-delay="100">Hire Us Now</p>
                    <Heading text={
                        <>
                            We Are Always Ready To
                            <br />
                            Take A Perfect Shot
                        </>
                    } />

                    <button className="start-button" data-aos="zoom-in" data-aos-delay="300">Get Started</button>
                </div>
            </section>

        </div>
    );
};

export default Contact;