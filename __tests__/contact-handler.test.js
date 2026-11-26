import handler from "../src/pages/api/form-submit"
import { fieldLimits } from "../lib/contact-form"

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
