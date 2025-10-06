import "./Contact.css";

export default function Contact() {
  return (
    <section className="section contact-section animate">
      <h2>Contact Details</h2>
      <div className="contact-details" style={{display:'block'}}>
        
        <span>
          <strong>Email:</strong>
          <a href="mailto:rajeshcp@email.com" target="_blank" rel="noopener noreferrer"> rajeshcp@email.com</a>
        </span>
        <span>
          <strong>Phone:</strong> +91-7795175542
        </span>
        <span>
          <strong>LinkedIn:</strong> <a href="https://linkedin.com/in/rajeshcp2003" target="_blank" rel="noopener noreferrer">linkedin.com/in/rajeshcp2003</a>
        </span>
        <span>
          <strong>Location:</strong> Mysuru, India
        </span>
        <span>
          <strong>GitHub:</strong> <a href="https://github.com/rajeshcp2403" target="_blank" rel="noopener noreferrer">github.com/rajeshcp2403</a>
        </span>
      </div>
    </section>
  );
}