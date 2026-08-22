"use client";

// import { ChangeEvent, SubmitEvent, useState } from 'react';
import { ContactUsStyle } from "./ContactUsStyle";
import { FaAddressBook } from "react-icons/fa";
import { BiPhone } from "react-icons/bi";
import { MdEmail } from "react-icons/md";
import { CgLock } from "react-icons/cg";

const ContactUs = () => {
  // const [formData, setFormData] = useState({
  // 	name: '',
  // 	email: '',
  // 	phone: '',
  // 	subject: '',
  // 	message: '',
  // });

  // const handleChange = (
  // 	e:
  // 		| ChangeEvent<HTMLInputElement>
  // 		| ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>,
  // ) => {
  // 	setFormData({ ...formData, [e.target.name]: e.target.value });
  // };

  // const handleSubmit = (e: SubmitEvent) => {
  // 	e.preventDefault();
  // 	alert('Thank you for reaching out! We will get back to you shortly.');
  // 	setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  // };

  return (
    <ContactUsStyle>
      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-subtitle">
            Get in touch with Mascourt Builders Limited. We&apos;re here to
            answer your questions and discuss your project requirements.
          </p>
        </div>
      </header>

      <div className="container">
        <div className="contact-grid">
          <div className="info-card">
            <h2>Reach Out To Us</h2>
            <p className="info-description">
              Whether you need civil engineering consultancy, surveying, or full
              project management, our team is ready to help bring your vision to
              life.
            </p>

            <div className="info-list">
              <div className="info-item">
                <div className="icon">
                  <FaAddressBook color="red" />
                </div>
                <div>
                  <h3>Office Address</h3>
                  <p>11, Adana Lane, Yaba, Lagos State, Nigeria</p>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">
                  <BiPhone color="red" />
                </div>
                <div>
                  <h3>Phone Numbers</h3>
                  <p>
                    <a href="tel:08063052229">+234 806 305 2229</a> /{" "}
                    <a href="tel:08054723209">+234 805 472 3209</a>
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">
                  <MdEmail />
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>
                    <a href="mailto:mascourtbuilderslimited306@gmail.com">
                      mascourtbuilderslimited306@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">
                  <CgLock />
                </div>
                <div>
                  <h3>Business Hours</h3>
                  <p>Monday – Friday: 8:00 AM – 5:00 PM</p>
                  <p>Saturday – Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="form-card">
						<h2>Send Us a Message</h2>
						<form onSubmit={handleSubmit} className="contact-form">
							<div className="form-group">
								<label htmlFor="name">Full Name *</label>
								<input
									type="text"
									id="name"
									name="name"
									value={formData.name}
									onChange={handleChange}
									placeholder="John Doe"
									required
								/>
							</div>

							<div className="form-row">
								<div className="form-group">
									<label htmlFor="email">Email Address *</label>
									<input
										type="email"
										id="email"
										name="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="example@mail.com"
										required
									/>
								</div>

								<div className="form-group">
									<label htmlFor="phone">Phone Number</label>
									<input
										type="tel"
										id="phone"
										name="phone"
										value={formData.phone}
										onChange={handleChange}
										placeholder="08012345678"
									/>
								</div>
							</div>

							<div className="form-group">
								<label htmlFor="subject">Subject *</label>
								<input
									type="text"
									id="subject"
									name="subject"
									value={formData.subject}
									onChange={handleChange}
									placeholder="e.g., Civil Engineering Consultancy Inquiry"
									required
								/>
							</div>

							<div className="form-group">
								<label htmlFor="message">Message *</label>
								<textarea
									id="message"
									name="message"
									rows={5}
									value={formData.message}
									onChange={handleChange}
									placeholder="Tell us more about your project..."
									required
								/>
							</div>

							<button type="submit" className="submit-btn">
								Send Message
							</button>
						</form> 
					</div>*/}
        </div>
      </div>
    </ContactUsStyle>
  );
};

export default ContactUs;
