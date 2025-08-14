// ============================================================
// Main Backend API Server with Push Cycle and Firebase Auth
// ============================================================

// Import environment variables and necessary modules
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import axios from 'axios';
import twilio from 'twilio';
import FormData from 'form-data';
import Mailgun from 'mailgun.js';
import admin from 'firebase-admin';

// Import DB models (including SentAlert)
import { User, Organization, SOS, Contact, SentAlert } from './db/db.js';

// ============================================================
// Initialize Express App and Middleware
// ============================================================
const app = express();
const PORT = process.env.PORT || 3010;
app.use(cors());
app.use(express.json());

// ============================================================
// Initialize Firebase Admin SDKs
// ============================================================

try {
  let serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  if (serviceAccount.private_key) {
    serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n").trim();
  }
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  console.log("Default Firebase Admin initialized successfully.");
} catch (err) {
  // Suppress 'duplicate-app' error on hot-reloads, but log other errors
  if (err.code !== 'app/duplicate-app') {
    console.error("Error initializing default Firebase Admin:", err);
  }
}

try {
  let serviceAccountRegular = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_REGULAR);
  if (serviceAccountRegular.private_key) {
    serviceAccountRegular.private_key = serviceAccountRegular.private_key.replace(/\\n/g, "\n").trim();
  }
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccountRegular),
  }, 'safealert-2024');
  console.log("Firebase Admin for safealert-2024 initialized successfully.");
} catch (err) {
    // Suppress 'duplicate-app' error on hot-reloads, but log other errors
    if (err.code !== 'app/duplicate-app') {
        console.error("Error initializing Firebase Admin for safealert-2024:", err);
    }
}


// ============================================================
// Initialize Third-Party Clients
// ============================================================

// Initialize Mailgun client
const mailgun = new Mailgun(FormData);
const mg = mailgun.client({
  username: "api",
  key: process.env.API_KEY || "YOUR_MAILGUN_API_KEY",
  url: "https://api.eu.mailgun.net/", // Adjust based on region if needed
});

// ============================================================
// Firebase Authentication Middleware
// ============================================================

/**
 * Middleware to verify Firebase ID token.
 * The token should be provided in the Authorization header as "Bearer <token>".
 */
async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.split("Bearer ")[1] : null;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized: Missing Firebase token" });
  }
  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken; // Optionally attach decoded token info to req.user
    next();
  } catch (error) {
    console.error("Firebase token verification failed:", error);
    return res.status(401).json({ error: "Unauthorized: Invalid or expired token" });
  }
}


// ============================================================
// Helper Functions
// ============================================================

/**
 * Get geolocation data based on client IP.
 * @param {string} clientIP - The IP address of the client.
 * @returns {Promise<{lat: number, lon: number, location: string}>}
 */
async function getGeoLocation(clientIP) {
  try {
    const geoResponse = await axios.get(`http://ip-api.com/json/${clientIP}`);
    if (geoResponse.data && geoResponse.data.status === "success") {
      return {
        lat: geoResponse.data.lat,
        lon: geoResponse.data.lon,
        location: geoResponse.data.city || "unknown location",
      };
    }
  } catch (err) {
    console.error("IP geolocation error:", err.message);
  }
  // Default fallback values
  return { lat: 18.5204, lon: 73.8567, location: "Pune" };
}

// ============================================================
// API Endpoints
// ============================================================

/**
 * @route    POST /api/send-email
 * @desc     Sends an email via Mailgun.
 * @access   Private (Admin) - Requires Firebase token.
 */
app.post("/api/send-email", verifyFirebaseToken, async (req, res) => {
  const { to, subject, text } = req.body;

  if (!to || !subject || !text) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const data = await mg.messages.create("mail.safealert.in", {
      from: "SafeAlert <contact@mail.safealert.in>",
      to: [to],
      subject: subject,
      text: text,
    });
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route    GET /api/getAlerts
 * @desc     Proxies and returns alerts data from the SafeAlert API.
 * @access   Public
 */
app.get("/api/getAlerts", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:5000/getAlerts");
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching data from API:", error.message);
    res.status(500).json({ error: "Failed to fetch data from API" });
  }
});

/**
 * @route    POST /api/organizations
 * @desc     Create a new organization (NGO/Charity).
 * @access   Private (Admin) - Requires Firebase token.
 */
app.post("/api/organizations", verifyFirebaseToken, async (req, res) => {
  try {
    const newOrg = new Organization(req.body);
    await newOrg.save();
    res
      .status(201)
      .json({ message: "Organization added successfully", organization: newOrg });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to add organization", details: error.message });
  }
});

/**
 * @route    GET /api/organizations
 * @desc     Retrieve all organizations.
 * @access   Public
 */
app.get("/api/organizations", async (req, res) => {
  try {
    const orgs = await Organization.find();
    res.json(orgs);
  } catch (error) {
    console.error("Error fetching organizations:", error);
    res
      .status(500)
      .json({ error: "Failed to fetch organizations", details: error.message });
  }
});

/**
 * @route    PUT /api/organizations/:id
 * @desc     Update an organization by ID.
 * @access   Private (Admin) - Requires Firebase token.
 */
app.put("/api/organizations/:id", verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updatedOrg = await Organization.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedOrg)
      return res.status(404).json({ error: "Organization not found" });
    res.json({ message: "Organization updated successfully", organization: updatedOrg });
  } catch (error) {
    console.error("Error updating organization:", error);
    res
      .status(500)
      .json({ error: "Failed to update organization", details: error.message });
  }
});

/**
 * @route    DELETE /api/organizations/:id
 * @desc     Delete an organization by ID.
 * @access   Private (Admin) - Requires Firebase token.
 */
app.delete("/api/organizations/:id", verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;
    await Organization.findByIdAndDelete(id);
    res.json({ message: "Organization deleted successfully" });
  } catch (error) {
    console.error("Error deleting organization:", error);
    res
      .status(500)
      .json({ error: "Failed to delete organization", details: error.message });
  }
});

/**
 * @route    POST /api/sos
 * @desc     Processes SOS requests by storing SOS records in the database.
 * @access   Public
 */
app.post("/api/sos", async (req, res) => {
  let { service, location, lat, lon, latitude, longitude, ip, userDetails } = req.body;
  const clientIP = ip || req.headers["x-forwarded-for"] || req.connection.remoteAddress;
  console.log("Client IP:", clientIP);

  let finalLat = lat !== undefined ? lat : (latitude !== undefined ? latitude : null);
  let finalLon = lon !== undefined ? lon : (longitude !== undefined ? longitude : null);
  let humanLocation = (location && typeof location === "string") ? location : null;

  if (finalLat === null || finalLon === null) {
    const geo = await getGeoLocation(clientIP);
    finalLat = geo.lat;
    finalLon = geo.lon;
    if (!humanLocation) {
      humanLocation = geo.location;
    }
  } else {
    if (!humanLocation) {
      humanLocation = `Latitude: ${finalLat}, Longitude: ${finalLon}`;
    }
  }

  const coordinatesText = ` (Latitude: ${finalLat}, Longitude: ${finalLon})`;
  const services = Array.isArray(service) ? service : [service];
  if (!services.length) {
    return res.status(400).json({ message: "Service type is required" });
  }

  let messageParts = [];
  let sosRecords = [];
  for (const srv of services) {
    let description = "";
    switch (srv) {
      case "fire":
        description = `Fire services needed at location: ${humanLocation}${coordinatesText}`;
        break;
      case "medical":
        description = `Medical assistance required at location: ${humanLocation}${coordinatesText}`;
        break;
      case "rescue":
        description = `Rescue team requested at location: ${humanLocation}${coordinatesText}`;
        break;
      case "flood":
        description = `Flood relief needed at location: ${humanLocation}${coordinatesText}`;
        break;
      default:
        console.warn(`Invalid service type received: ${srv}`);
    }
    if (description) {
      messageParts.push(description);
      try {
        const record = await SOS.create({
          service: srv,
          lat: finalLat,
          lon: finalLon,
          address: humanLocation,
          message: description,
          ip: clientIP,
          userDetails: userDetails || {},
        });
        sosRecords.push(record);
      } catch (dbErr) {
        console.error(`Error saving SOS record for service ${srv}:`, dbErr);
        return res.status(500).json({
          message: "Error processing SOS request. Please try again later.",
        });
      }
    }
  }

  if (messageParts.length === 0) {
    return res.status(400).json({ message: "No valid service types provided" });
  }
  res.json({ message: "SOS records saved successfully", sos: sosRecords });
});

/**
 * @route    POST /api/send-message
 * @desc     Sends an SMS using Twilio.
 * @access   Private (Admin) - Requires Firebase token
 */
app.post("/api/send-message", verifyFirebaseToken, async (req, res) => {
  const { message } = req.body;
  if (!message || typeof message !== "string") {
    return res.status(400).json({ message: "Message text is required" });
  }

  await new Promise((resolve) => setTimeout(resolve, 1500));

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
  const emergencyContact = process.env.EMERGENCY_CONTACT_NUMBER;
  const client = twilio(accountSid, authToken);

  try {
    const smsResponse = await client.messages.create({
      body: message,
      from: twilioPhone,
      to: emergencyContact,
    });
    console.log("SMS sent with SID:", smsResponse.sid);
    res.json({ message: `Alert sent: ${message}`, sid: smsResponse.sid });
  } catch (err) {
    console.error("Error sending SMS:", err);
    res.status(500).json({
      message: "Error sending SMS. Please try again later.",
    });
  }
});

/**
 * @route    GET /api/sos
 * @desc     Retrieve all SOS messages from the database.
 * @access   Private (Admin) - Requires Firebase token.
 */
app.get("/api/sos", verifyFirebaseToken, async (req, res) => {
  try {
    const sosMessages = await SOS.find().sort({ createdAt: -1 });
    res.json(sosMessages);
  } catch (error) {
    console.error("Error fetching SOS messages:", error);
    res.status(500).json({ error: "Unable to fetch SOS messages", details: error.message });
  }
});

/**
 * @route    PUT /api/sos/:id
 * @desc     Update an SOS alert status by ID.
 * @access   Public
 */
app.put("/api/sos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updatedSOS = await SOS.findByIdAndUpdate(id, { status }, { new: true });
    if (!updatedSOS)
      return res.status(404).json({ message: "SOS alert not found" });
    res.json(updatedSOS);
  } catch (error) {
    console.error("Error updating SOS alert:", error);
    res
      .status(500)
      .json({ error: "Failed to update SOS alert", details: error.message });
  }
});

/**
 * @route    POST /api/contact
 * @desc     Save a new contact form submission.
 * @access   Public
 */
app.post("/api/contact", async (req, res) => {
  console.log("Received contact form data:", req.body);
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    console.log("Contact saved:", newContact);
    res
      .status(201)
      .json({ message: "Contact form submitted successfully", contact: newContact });
  } catch (error) {
    console.error("Error saving contact:", error.message);
    res
      .status(500)
      .json({ error: "Failed to submit contact form", details: error.message });
  }
});

/**
 * @route    GET /api/contact
 * @desc     Retrieve all contact form submissions.
 * @access   Private (Admin) - Requires Firebase token.
 */
app.get("/api/contact", verifyFirebaseToken, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error("Error fetching contact data:", error);
    res.status(500).json({ error: "Failed to fetch contact data" });
  }
});

/**
 * @route    PUT /api/contact/:id
 * @desc     Update a contact submission by ID.
 * @access   Public
 */
app.put("/api/contact/:id", async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedContact);
  } catch (error) {
    console.error("Error updating contact:", error);
    res
      .status(500)
      .json({ error: "Failed to update contact", details: error.message });
  }
});

/**
 * @route    GET /api/getPredictions/:area
 * @desc     Proxies and returns flood predictions for a specified area.
 * @access   Public
 */
app.get("/api/getPredictions/:area", async (req, res) => {
  const { area } = req.params;
  try {
    const response = await axios.get(
      `http://localhost:5000/getPredictions/${encodeURIComponent(area)}`
    );
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching predictions for ${area}:`, error.message);
    res.status(500).json({ error: `Failed to fetch predictions for ${area}` });
  }
});

/**
 * @route    POST /api/send-test-notification
 * @desc     Send a test push to the 'safealert-test' topic
 * @access   Public (or admin-secured)
 */
app.post('/api/send-test-notification', async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: 'title and body required' });
  }
  try {
    const message = {
      notification: { title, body },
      topic: 'safealert-test'
    };
    const response = await admin.app('safealert-2024').messaging().send(message);
    res.json({ success: true, messageId: response });
  } catch (err) {
    console.error('Test notification error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// Start the Server
// ============================================================
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

export default app;