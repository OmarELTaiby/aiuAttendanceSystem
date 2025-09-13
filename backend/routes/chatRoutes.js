



import express from 'express';

const router = express.Router();

router.post('/', (req, res) => {
  const userMessage = req.body.message?.toLowerCase().trim();
  let reply = "Sorry, I didn't understand that. Try asking something like 'how to take attendance' or 'generate QR code'.";

  if (!userMessage) {
    return res.json({ reply: "Please enter a message so I can assist you." });
  }

  if (/^(hi|hello|hey)\b/.test(userMessage)) {
    reply = "Hi there! How can I help you?";
  } else if (/help|support/.test(userMessage)) {
    reply = "Sure! You can ask about taking attendance, generating QR codes, or managing classes.";
  } else if (/how to (add|create) class/.test(userMessage)) {
    reply = "To add a class, fill in the class name, code, and time, then click '+ Add Class'.";
  } else if (/delete class|remove class/.test(userMessage)) {
    reply = "Deleting a class isn't available in the UI right now. Contact the system admin.";
  } else if (/edit class|update class/.test(userMessage)) {
    reply = "Class editing isn't supported yet. You can remove and re-add the class with changes.";
  } else if (/take attendance|mark attendance|how to take/.test(userMessage)) {
    reply = "To take attendance, choose a class and either scan a QR code or manually submit attendance.";
  } else if (/generate qr|create qr|qr code for student/.test(userMessage)) {
    reply = "To generate a QR code, go to the 'Generate QR Code' section and enter student/class details.";
  } else if (/scan qr|qr scanner|scan student id/.test(userMessage)) {
    reply = "Use the camera scanner in the 'Scan QR' section to read student QR codes for attendance.";
  } else if (/search attendance|find student/.test(userMessage)) {
    reply = "To search for a student's attendance, first select a class, then use the search input.";
  } else if (/qr not working|scan failed|scanner issue/.test(userMessage)) {
    reply = "Check camera permissions, refresh the page, and ensure the QR is clearly visible.";
  } else if (/logout|sign out/.test(userMessage)) {
    reply = "Click the red 'Logout' button in the top-right corner to sign out.";
  } else if (/who created|who developed/.test(userMessage)) {
    reply = "This system was developed by AIU students for secure class attendance tracking.";
  } else if (/bug|issue|problem/.test(userMessage)) {
    reply = "Please report any issues to your instructor or via the university's support contact.";
  } else if (/bulk attendance|mark multiple|batch attendance/.test(userMessage)) {
    reply = "Currently, attendance is one-by-one. Batch marking may be added in future updates.";
  } else if (/supported browser|browser support/.test(userMessage)) {
    reply = "This system works best on modern browsers like Chrome or Firefox.";
  } else if (/what is this|about this system|purpose/.test(userMessage)) {
    reply = "This is AIU's Smart Attendance System. Instructors can manage classes and attendance using QR or manual input.";
  } else if (/class not showing|can.t find class/.test(userMessage)) {
    reply = "Make sure the class was successfully added. Refresh the page or try logging out and in again.";
  } else if (/form not working|can.t submit|validation error/.test(userMessage)) {
    reply = "Check that all fields are filled correctly. Time format and class code are required.";
  }

  res.json({ reply });
});

export default router;




/* import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();
const router = express.Router();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/', async (req, res) => {
  const { message } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: message }],
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error communicating with OpenAI');
  }
});

export default router;*/