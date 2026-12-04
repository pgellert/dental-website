import handler from "../src/pages/api/form-submit"
import { fieldLimits } from "../lib/contact-form"
import { SendEmailCommand } from "@aws-sdk/client-ses"

const mockSend = jest.fn()
jest.mock("@aws-sdk/client-ses", () => ({
  SESClient: jest.fn(() => ({ send: (...args) => mockSend(...args) })),
  SendEmailCommand: jest.fn(),
}))

test.each(Object.entries(fieldLimits))(
  "rejects oversized %s before sending email",
  async (field, limit) => {
    const body = {
      name: "A",
      email: "a@example.org",
      phone: "1",
      locale: "en",
      message: "",
    }
    body[field] = "x".repeat(limit + 1)
    const res = { status: jest.fn().mockReturnThis(), end: jest.fn() }
    await handler({ method: "POST", body }, res)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(mockSend).not.toHaveBeenCalled()
  },
)

test.each([
  ["", undefined],
  [undefined, undefined],
  ["a@example.org", undefined],
  ["", "implant"],
])(
  "accepts a callback request with email %p and topic %p",
  async (email, request) => {
    mockSend.mockClear()
    SendEmailCommand.mockClear()
    const body = {
      name: "Test",
      email,
      phone: "123",
      locale: "en",
      message: "",
      request,
    }
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() }
    await handler({ method: "POST", body }, res)
    expect(res.status).toHaveBeenCalledWith(200)
    expect(mockSend).toHaveBeenCalledTimes(1)
    const [submission] = SendEmailCommand.mock.calls[0]
    expect(submission.ReplyToAddresses).toEqual(email ? [email] : undefined)
    const text = submission.Message.Body.Text.Data
    expect(text).toContain("Phone: 123")
    expect(text.includes("Téma: Implantációs konzultáció")).toBe(
      request === "implant",
    )
  },
)

test.each([{ email: "not-an-email" }, { request: "unknown-topic" }])(
  "rejects an invalid optional field %p",
  async (fields) => {
    mockSend.mockClear()
    const body = {
      name: "Test",
      email: "",
      phone: "123",
      locale: "en",
      message: "",
      ...fields,
    }
    const res = { status: jest.fn().mockReturnThis(), end: jest.fn() }
    await handler({ method: "POST", body }, res)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(mockSend).not.toHaveBeenCalled()
  },
)
