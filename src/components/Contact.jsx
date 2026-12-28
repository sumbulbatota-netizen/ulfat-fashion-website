import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function sendMessage() {
    if (name === "" || email === "" || message === "") {
      alert("Please fill all boxes");
      return;
    }

    alert("Thank you " + name + ", your message has been sent");

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="contact-page">
      <p className="contact-small-title">GET IN TOUCH</p>

      <h2 className="contact-title">
        Contact <span>Us</span>
      </h2>

      <p className="contact-text">We would love to hear from you.</p>

      <div className="contact-info-row">
        <div className="contact-info-card">
          <div className="contact-icon">📧</div>
          <h4>Email</h4>
          <p>hello@blushbloom.com</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-icon">📞</div>
          <h4>Phone</h4>
          <p>0300-1234567</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-icon">📍</div>
          <h4>Address</h4>
          <p>Karachi, Pakistan</p>
        </div>
      </div>

      <div className="contact-form">
        <h3>Send a Message</h3>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        <button onClick={sendMessage}>Send Message →</button>
      </div>
    </section>
  );
}

export default Contact;