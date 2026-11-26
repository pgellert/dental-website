import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses"

const sesClient = new SESClient({
  region: "us-east-1",
  credentials: {
    accessKeyId: process.env.NEXT_PUBLIC_ACCESS_KEY || "",
    secretAccessKey: process.env.NEXT_PUBLIC_SECRET_KEY || "",
  },
})

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email: string): boolean {
  return emailPattern.test(email)
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).end()
  }

  let body
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body
  } catch {
    return res.status(400).end()
  }
  if (
    !body ||
    !["name", "email", "phone", "locale", "message"].every(
      (field) => typeof body[field] === "string",
    ) ||
    !isValidEmail(body.email)
  ) {
    return res.status(400).end()
  }

  const message = [
    `Name: ${body.name}`,
    `Email: ${body.email}`,
    `Phone: ${body.phone}`,
    `Locale: ${body.locale}`,
    `Message: ${body.message}`,
  ].join("\n")

  const params = {
    Destination: {
      ToAddresses: [process.env.NEXT_PUBLIC_FORM_EMAIL_TO],
      CcAddresses: [process.env.NEXT_PUBLIC_FORM_EMAIL_CC],
    },
    Message: {
      Subject: {
        Charset: "UTF-8",
        Data: "Contact Form Submission",
      },
      Body: {
        Text: {
          Charset: "UTF-8",
          Data: message,
        },
      },
    },
    Source: "forms@fogorvosgyor.hu",
    ReplyToAddresses: [body.email],
  }

  await sesClient.send(new SendEmailCommand(params))

  res.status(200).json({ status: "Ok" })
}
