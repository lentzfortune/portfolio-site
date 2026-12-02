import dotenv from "dotenv";
import express from "express";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";
import { awsCredentialsProvider } from "@vercel/oidc-aws-credentials-provider";

dotenv.config({ path: "sendgrid.env" });

const config = {
  region: process.env.AWS_REGION,
  credentials: awsCredentialsProvider({
    roleArn: process.env.AWS_ROLE_ARN
  })
};

const client = new SNSClient(config);

const app = express();
const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

app.use(express.json({ limit: "20kb" }));

app.post("/api/contact", async (req, res) => {
  const { firstName, lastName, email, message } = req.body;

  if (![firstName, lastName, email, message].every(
    (value) => typeof value === "string" && value.trim()
  )) {
    return res.status(400).json({
      message: "Please complete every field."
    });
  }

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      message: "Please enter a valid email address."
    });
  }

  try {
    if (!process.env.SNS_TOPIC_ARN) {
      throw new Error("SNS_TOPIC_ARN is not configured");
    }

    const input = {
      TopicArn: process.env.SNS_TOPIC_ARN,
      Subject: "New Portfolio Contact",
      Message: `Message from ${firstName} ${lastName}
Email: ${email}
Message: ${message}`
    };

    const command = new PublishCommand(input);
    const response = await client.send(command);

    console.log("SNS Message ID:", response.MessageId);

    return res.json({
      message: "Message sent successfully."
    });

  } catch (error) {
    console.error("AWS SNS error:", error);

    return res.status(500).json({
      message: "Unable to send message right now."
    });
  }
});

export default app;