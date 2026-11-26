import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses"

import { fieldLimits, isValidContactEmail } from "../../../lib/contact-form"

const sesClient = new SESClient({
  region: "us-east-1",
  credentials: {
    accessKeyId: process.env.NEXT_PUBLIC_ACCESS_KEY || "",
    secretAccessKey: process.env.NEXT_PUBLIC_SECRET_KEY || "",
  },
})

export const config = { api: { bodyParser: { sizeLimit: "64kb" } } }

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
    !Object.entries(fieldLimits).every(
      ([field, limit]) =>
        typeof body[field] === "string" && body[field].length <= limit,
    ) ||
    !body.name.trim() ||
    !body.phone.trim() ||
    !isValidContactEmail(body.email)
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
