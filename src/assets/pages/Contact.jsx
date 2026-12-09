import Header from "../inc/Header";
import Footer from "../inc/Footer";
import React, { useRef, useState } from "react";
// import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        "service_oiftupz",
        "template_bnsl21o",
        form.current,
        {
          publicKey: "Xiuz9B0D40tqazbvC",
        }
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error(error);
          setStatus("Failed to send message. Please try again.");
        }
      );
  };

  return (

    <>
      <Header />
      
      <div className="relative bg-blue-900 mt-24 bg-contain h-48 sm:h-[420px] sm:mt-28 sm:bg-cover">  
        <div className="about-banner w-full "></div>
            <div className="relative min-h-[200px] flex justify-center items-center align-middle md:min-h-[400px]">
              <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">Get in Touch with TDSK</h1>
            </div>
      </div> 

      <div className="relative flex w-full justify-between items-center gap-10">
        <div className="w-full md:w-1/2">
            <section className="contact-section">
              <h2>Get In Touch</h2>

              <form ref={form} onSubmit={sendEmail}>

                <input
                  type="text"
                  name="from_name"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  name="from_email"
                  placeholder="Your Email"
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  required
                />

                <button type="submit">
                  Send Message
                </button>

                <p>{status}</p>
              </form>
            </section>
        </div>
        <div className="form w-full md:w-1/2"></div>
      </div>        

      <Footer />
    </>
    
  );
};

export default Contact;