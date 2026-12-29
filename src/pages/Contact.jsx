
import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  // Replace this with your actual email address.
  const emailAddress = 'shubham.gautam616@gmail.com'

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(form.subject)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )

    window.location.href =
      `mailto:${emailAddress}?subject=${subject}&body=${body}`
  }

  return (
    <main className="inner-page">
      <div className="container">

        <div className="inner-page-header">
          <p className="section-label">GET IN TOUCH</p>
          <h1 className="section-title">Let's Talk</h1>
          <p className="section-description">
            Have an opportunity, a project idea or simply want to connect?
            Feel free to send me a message.
          </p>
        </div>

        <div className="contact-layout">

          {/* Contact information */}
          <section className="contact-information">
            <p className="section-label">CONTACT DETAILS</p>
            <h2>Let's connect.</h2>

            <p className="contact-intro">
              I'm open to connecting with developers, exploring
              opportunities and discussing interesting projects.
            </p>

            <div className="contact-detail">
              <span className="contact-icon">@</span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${emailAddress}`}>
                  {emailAddress}
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">GH</span>
              <div>
                <h3>GitHub</h3>
                <a
                  href="https://github.com/sgshubham616"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/sgshubham616
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">IN</span>
              <div>
                <h3>LinkedIn</h3>
                <a
                  href="https://www.linkedin.com/in/shubham-gautam616"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin/in/shubham-gautam616
                </a>
              </div>
            </div>
          </section>

          {/* Contact form */}
          <section className="contact-form-wrapper">
            <h2>Send a Message</h2>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="button">
                Send Message
              </button>

              <p className="form-note">
                This will open your default email application to send
                the message.
              </p>
            </form>
          </section>

        </div>
      </div>
    </main>
  )
}

export default Contact
