
import { useState } from 'react'
import { FaAddressCard } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

function Contact() {
  const emailAddress = 'shubham.gautam616@gmail.com'

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSending(true)
    setStatus('')

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setStatus('success')

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      })

    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')

    } finally {
      setSending(false)
    }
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

          {/* Contact Information */}
          <section className="contact-information">
            <p className="section-label">CONTACT DETAILS</p>
            <h2>Let's connect.</h2>

            <p className="contact-intro">
              I'm open to connecting with developers, exploring opportunities
              and discussing interesting projects.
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
                  linkedin.com/in/shubham-gautam616
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">
                <FaAddressCard />
              </span>
              <div>
                <h3>Digital Card</h3>
                <a
                  href="https://shubhamg.com.np/card"
                  target="_blank"
                  rel="noreferrer"
                >
                  Click to view Digital Card
                </a>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <section className="contact-form-wrapper">
            <h2>Send a Message</h2>

            <form
              onSubmit={handleSubmit}
              className="contact-form"
            >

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

              <button
                type="submit"
                className="button"
                disabled={sending}
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className="form-success">
                  Message sent successfully! Thank you for reaching out.
                </p>
              )}

              {status === 'error' && (
                <p className="form-error">
                  Failed to send your message. Please try again.
                </p>
              )}

            </form>
          </section>

        </div>
      </div>
    </main>
  )
}

export default Contact
