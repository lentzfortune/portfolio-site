import dotenv from "dotenv";
import express from "express";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns"; 

dotenv.config({ path: "sendgrid.env" });

const config = {
  region: process.env.AWS_REGION
};
const client = new SNSClient(config);

const app = express();
const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

app.use(express.json({ limit: "20kb" }));

app.post("/api/contact", async (req, res) => {
  const { firstName, lastName, email, message } = req.body;

  if (![firstName, lastName, email, message].every(
    (value) => typeof value === "string" && value.trim(),
  )) {
    return res.status(400).json({ message: "Please complete every field." });
  }

  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  

  const escapeHtml = (value) => value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
/*form data variables are: firstName, lastName, email, and message */
  try {
    const input = {
      TopicArn: process.env.SNS_TOPICARN,
      Subeject: "New Portfolio Contact",
      Email: SENDGRID_FROM_EMAIL,
      Message: `Message from ${firstName} + "" + ${lastName} + \n Emai: ${email} \n message`
    };
    const command = new PublishCommand(input);
    const response = await client.send(command);
  

    return res.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("SendGrid error:", error.response?.body || error.message);
    return res.status(500).json({ message: "Unable to send message right now." });
  }
});

export default app;
