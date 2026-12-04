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
  const { name, email = "", phone, locale, message, request } = body ?? {}
  const fields = { name, email, phone, locale, message }
  if (
    !Object.entries(fieldLimits).every(
      ([field, limit]) =>
        typeof fields[field] === "string" && fields[field].length <= limit,
    ) ||
    !name.trim() ||
    !phone.trim() ||
    (request !== undefined && request !== "implant") ||
    (email !== "" && !isValidContactEmail(email))
  ) {
    return res.status(400).end()
  }

  const emailText = [
    `Name: ${name}`,
    ...(email ? [`Email: ${email}`] : []),
    `Phone: ${phone}`,
    `Locale: ${locale}`,
    ...(request === "implant" ? ["Téma: Implantációs konzultáció"] : []),
    `Message: ${message}`,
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
          Data: emailText,
        },
      },
    },
    Source: "forms@fogorvosgyor.hu",
    ...(email ? { ReplyToAddresses: [email] } : {}),
  }

  await sesClient.send(new SendEmailCommand(params))

  res.status(200).json({ status: "Ok" })
}
