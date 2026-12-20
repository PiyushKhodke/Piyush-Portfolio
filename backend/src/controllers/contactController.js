import Contact from "../models/Contact.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createContact(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required."
      });
    }

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address."
      });
    }

    if (name.trim().length < 2 || message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name and a message of at least 10 characters."
      });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim() || "Portfolio enquiry",
      message: message.trim()
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been received. Thank you for reaching out!",
      data: { id: contact._id }
    });
  } catch (error) {
    next(error);
  }
}

export async function getContacts(_req, res, next) {
  try {
    const contacts = await Contact.find()
      .select("-__v")
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
}
