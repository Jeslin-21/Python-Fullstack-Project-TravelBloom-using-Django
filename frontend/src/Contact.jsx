
import React, { useState } from 'react';
import './Contact.css';
import API from "./api/axios";

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Send contact details to Django
    const handleSubmit = async (event) => {
        event.preventDefault();

        const { name, email, subject, message } = formData;

        if (
            name.trim() === '' ||
            email.trim() === '' ||
            subject === '' ||
            message.trim() === ''
        ) {
            alert('Please fill in all the fields!');
            return;
        }

        try {
            const response = await API.post("contacts/", {
                name: name,
                email: email,
                subject: subject,
                message: message
            });

            alert(
                'Thank you, ' + name +
                '! Your message has been submitted successfully.'
            );

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });

            console.log("Saved successfully:", response.data);

        } catch (error) {
            console.log("Error:", error);
            console.log("Backend error:", error.response?.data);

            alert('Message submission failed. Please try again.');
        }
    };

    return (
        <div className="cont-about">

            <h1>Contact Us</h1>

            <p>
                We'd love to hear from you! Whether you have a<br />
                question need help planning your trip,<br />
                or just want to say hello-we're here for you.
            </p>

            <div className="cont-details">

                {/* Location */}
                <div className="details">
                    <div className="icon location">
                        <svg viewBox="0 0 24 24" className="contact-svg">
                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                        </svg>
                    </div>

                    <h3>Location</h3>
                    <h4>TravelBloom, India</h4>
                    <h5>Explore the world with us</h5>
                </div>

                {/* Phone */}
                <div className="details">
                    <div className="icon phone">
                        <svg viewBox="0 0 24 24" className="contact-svg">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.2 18.8a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 8.95a16 16 0 0 0 6 6l1.32-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
                        </svg>
                    </div>

                    <h3>Phone</h3>
                    <h4>+91 938372 48292</h4>
                    <h5>Mon-Sat, 9:00 AM-6:00 PM</h5>
                </div>

                {/* Email */}
                <div className="details">
                    <div className="icon email">
                        <svg viewBox="0 0 24 24" className="contact-svg">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-10 7L2 7" />
                        </svg>
                    </div>

                    <h3>Email</h3>
                    <h4>travelbloom@gmail.com</h4>
                    <h5>We reply within 24 hours.</h5>
                </div>

                {/* Social */}
                <div className="details">
                    <div className="icon social">
                        <svg viewBox="0 0 24 24" className="contact-svg">
                            <circle cx="18" cy="5" r="3" />
                            <circle cx="6" cy="12" r="3" />
                            <circle cx="18" cy="19" r="3" />
                            <path d="m8.7 10.5 6.6-4M8.7 13.5l6.6 4" />
                        </svg>
                    </div>

                    <h3>Follow us</h3>

                    <div className="social-icons">

                        {/* Facebook */}
                        <svg viewBox="0 0 24 24" className="facebook-svg">
                            <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
                        </svg>

                        {/* Instagram */}
                        <svg viewBox="0 0 24 24" className="instagram-svg">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.5" cy="6.5" r="1" className="instagram-dot" />
                        </svg>

                        {/* YouTube */}
                        <svg viewBox="0 0 24 24" className="youtube-svg">
                            <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5Z" />
                            <path d="m10 15.5 5-3.5-5-3.5v7Z" className="youtube-play" />
                        </svg>

                        {/* LinkedIn */}
                        <svg viewBox="0 0 24 24" className="linkedin-svg">
                            <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.1A4.1 4.1 0 0 1 16.8 8c3.9 0 4.6 2.5 4.6 5.8V21h-3.8v-6.4c0-1.5 0-3.5-2.1-3.5s-2.4 1.6-2.4 3.4V21H9.4V9Z" />
                        </svg>

                    </div>
                </div>

                {/* Contact Form */}
                <form id="contact-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <h1>Send Us a Message</h1>
                    </div>

                    <div className="form-group">
                        <label htmlFor="name">Name</label>

                        <div className="contactinput-box">
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="gmail">Email</label>

                        <div className="contactinput-box">
                            <input
                                type="email"
                                id="gmail"
                                name="email"
                                placeholder="your@gmail.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="subject">Subject</label>

                        <div className="contactinput-box">
                            <select
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                            >
                                <option value="">Select a subject</option>
                                <option value="Booking">Booking</option>
                                <option value="Package Information">
                                    Package Information
                                </option>
                                <option value="Destination Information">
                                    Destination Information
                                </option>
                                <option value="General Enquiry">
                                    General Enquiry
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>

                        <div className="textarea-box">
                            <textarea
                                id="message"
                                name="message"
                                className="message"
                                placeholder="Type your message here.."
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <button type="submit" id="send-btn">
                            Send Message
                        </button>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default Contact;
