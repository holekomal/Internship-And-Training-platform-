import React from 'react';
import "./Footar.css";
function Footer() {
  return (
    <footer style={{ backgroundColor: 'antiquewhite', padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3 style={{ marginBottom: '10px' }}>Address</h3>
          <p>Office No. 1, Laxmi Sadan, Pune, Maharashtra 411001</p>
          <div style={{ width: '100%', height: '200px', backgroundColor: '#eee', marginTop: '10px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.335969565551!2d73.8553435!3d18.5186252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c082725964d9%3A0x8998059886134b2f!2sLaxmi%20Sadan!5e0!3m2!1sen!2sin!4v1706692806253!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: '0' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pune Location" 
            ></iframe>
          </div>
        </div>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3 style={{ marginBottom: '10px' }}>General Enquiry</h3>
          <p>Email: example@example.com</p>
          <p>Phone: +91 00000000 +91 00000000</p>
        </div>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3 style={{ marginBottom: '10px' }}>Contact</h3>
          <p>Email: example@example.com</p>
          <p>Phone: +91 000000</p>
        </div>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3 style={{ marginBottom: '10px' }}>Schedule</h3>
          <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
          <p>Saturday: 10:00 AM - 2:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;