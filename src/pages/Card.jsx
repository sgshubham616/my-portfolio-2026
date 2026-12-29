
import { Link } from 'react-router-dom'
import './Card.css'

import {
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaGlobe,
} from 'react-icons/fa'

const contact = {
  name: 'Shubham Gautam',
  title: 'Electrical Engineer | Software Developer',
  email: 'shubham.gautam616@gmail.com',
  phone: '+977-9818451737',
  whatsapp: '9779818451737',
  facebook: 'https://www.facebook.com/sgshubham616',
  website: 'https://shubhamg.com.np',
  github: 'https://github.com/sgshubham616',
  linkedin: 'https://www.linkedin.com/in/shubham-gautam616/',
}

// Save contact as a VCF file
function saveContact() {
  const vCard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${contact.name}`,
    'N:Gautam;Shubham;;;',
    `TITLE:${contact.title}`,
    `TEL;TYPE=CELL:${contact.phone}`,
    `EMAIL:${contact.email}`,
    `URL:${contact.website}`,
    `URL;TYPE=WhatsApp:https://wa.me/${contact.whatsapp}`,
    `URL;TYPE=Facebook:${contact.facebook}`,
    `URL;TYPE=GitHub:${contact.github}`,
    `URL;TYPE=LinkedIn:${contact.linkedin}`,
    'END:VCARD',
  ].join('\r\n')

  const file = new Blob([vCard], {
    type: 'text/vcard;charset=utf-8',
  })

  const url = URL.createObjectURL(file)
  const link = document.createElement('a')

  link.href = url
  link.download = 'Shubham-Gautam.vcf'

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}

function Card() {
  return (
    <main className="card-page">
      <div className="digital-card">

        {/* Card Header */}
        <div className="card-top">
          <span className="card-brand">
            SG<span>.</span>
          </span>
          <span className="card-label">
            DIGITAL BUSINESS CARD
          </span>
        </div>

        {/* Profile */}
        <div className="card-profile">
          <img
            className="card-photo"
            src="/profile.jpg"
            alt="Shubham Gautam"
          />

          <div>
            <p className="card-eyebrow">HELLO, I'M</p>
            <h1>{contact.name}</h1>
            <p className="card-role">{contact.title}</p>
          </div>
        </div>

        <div className="card-divider" />

        {/* Contact Information */}
        <p className="card-contact-heading">
          LET'S CONNECT
        </p>

        <div className="card-contact-list">

          {/* Email */}
          <a
            href={`mailto:${contact.email}`}
            className="card-contact-item"
          >
            <span className="contact-icon email-icon">
              <FaEnvelope />
            </span>
            <span>
              <small>Email</small>
              {contact.email}
            </span>
          </a>

          {/* Phone */}
          <a
            href={`tel:${contact.phone}`}
            className="card-contact-item"
          >
            <span className="contact-icon phone-icon">
              <FaPhone />
            </span>
            <span>
              <small>Phone</small>
              {contact.phone}
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="card-contact-item"
          >
            <span className="contact-icon whatsapp-icon">
              <FaWhatsapp />
            </span>
            <span>
              <small>WhatsApp</small>
              Message me on WhatsApp
            </span>
          </a>

          {/* Facebook */}
          <a
            href={contact.facebook}
            target="_blank"
            rel="noreferrer"
            className="card-contact-item"
          >
            <span className="contact-icon facebook-icon">
              <FaFacebookF />
            </span>
            <span>
              <small>Facebook</small>
              Connect on Facebook
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="card-contact-item"
          >
            <span className="contact-icon linkedin-icon">
              <FaLinkedinIn />
            </span>
            <span>
              <small>LinkedIn</small>
              Connect professionally
            </span>
          </a>

          {/* GitHub */}
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="card-contact-item"
          >
            <span className="contact-icon github-icon">
              <FaGithub />
            </span>
            <span>
              <small>GitHub</small>
              View my projects
            </span>
          </a>

          {/* Website */}
          <a
            href={contact.website}
            target="_blank"
            rel="noreferrer"
            className="card-contact-item"
          >
            <span className="contact-icon website-icon">
              <FaGlobe />
            </span>
            <span>
              <small>Website</small>
              shubhamg.com.np
            </span>
          </a>

        </div>

        {/* Save Contact */}
        <button
          className="save-contact-button"
          onClick={saveContact}
        >
          ↓ &nbsp; Save as Contact
        </button>

        <p className="card-footer-text">
          Thanks for connecting. Let's build something meaningful.
        </p>

      </div>

      <Link to="/" className="back-to-portfolio">
        ← Back to portfolio
      </Link>
    </main>
  )
}

export default Card
