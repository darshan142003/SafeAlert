// ====== db/db.js ======
import mongoose from "mongoose";

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/safealert")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

/* Banking Details Subdocument Schema */
const bankingDetailsSchema = new mongoose.Schema({
  bankName: { type: String, required: true },
  accountNumber: { type: String, required: true },
  routingNumber: { type: String, required: true },
  ifsc: { type: String, default: "" },
  branch: { type: String, default: "" }
});

/* Unified Organization Schema for both NGOs and Charities */
const organizationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["NGO", "Charity", "Foundation"], required: true, default: "NGO" },
  disaster: { type: String, required: true },
  area: { type: String, required: true },
  description: { type: String, required: true },
  contactEmail: { type: String, required: true },
  contactPhone: { type: String, required: true },
  website: { type: String, default: "" },
  address: { type: String, required: true },
  logo: { type: String, default: "" },
  bankingDetails: { type: bankingDetailsSchema, required: true },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

/* SOS Schema */
const sosSchema = new mongoose.Schema({
  service: { type: String, required: true },
  status: { type: String, enum: ["pending", "processing", "resolved"], default: "pending" },
  lat: { type: Number, default: null },
  lon: { type: Number, default: null },
  address: { type: String, default: null },
  message: { type: String, required: true },
  ip: { type: String, default: null },
  userDetails: {
    name: { type: String, default: null },
    phone: { type: String, default: null }
  },
  createdAt: { type: Date, default: Date.now }
});

/* Contact Schema */
const contactSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  company: { type: String, default: "" },
  message: { type: String, required: true },
  status: { type: String, enum: ['unread', 'read', 'archived'], default: 'unread' },
  starred: { type: Boolean, default: false },
  replied: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

/* User Schema */
const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

/* SentAlert Schema for de-dupe */
const sentAlertSchema = new mongoose.Schema({
  alertId: { type: String, required: true, unique: true },
  sentAt:  { type: Date,   default: Date.now }
});
// TTL index to auto-remove old entries (optional)
sentAlertSchema.index({ sentAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 30 }); // 30 days

// Models
const User         = mongoose.model("User", userSchema);
const Organization = mongoose.model("Organization", organizationSchema, "organization");
const SOS          = mongoose.model("SOS", sosSchema, "sos");
const Contact      = mongoose.model("Contact", contactSchema, "contact");
const SentAlert    = mongoose.model("SentAlert", sentAlertSchema, "sent_alerts");

export { User, Organization, SOS, Contact, SentAlert };
