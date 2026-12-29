const Contact = require('./models/Contact');
const dns = require('dns');
if (process.env.NODE_ENV !== 'production') {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
}
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Home route
app.get('/', (req, res) => {
    res.send('Portfolio Backend is Running!');
});

// Portfolio information
app.get('/api/info', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Shubham Portfolio API',
        developer: 'Shubham Gautam',
        role: 'Electrical Engineer | Software Developer'
    });
});

// Skills
app.get('/api/skills', (req, res) => {
    res.json({
        success: true,
        skills: [
            'Flutter',
            'Dart',
            'C#',
            '.NET',
            'JavaScript',
            'React',
            'Node.js',
            'REST APIs'
        ]
    });
});

// Contact form

app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Check required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required.'
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address.'
            });
        }

        // Save contact submission to MongoDB
        const newContact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        console.log('Contact saved successfully:', newContact._id);

        return res.status(201).json({
            success: true,
            message: 'Your message has been received successfully!',
            contactId: newContact._id
        });

    } catch (error) {
        console.error('Contact submission error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to save your message. Please try again.'
        });
    }
});

// Start server after connecting to database
const startServer = async () => {
    await connectDB();

   app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
};

startServer();
