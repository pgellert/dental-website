import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { useRouter } from "next/router"
import ContactPage from "../src/pages/contact-us"

jest.mock(
  "@components/base-page",
  () =>
    ({ children }) =>
      children,
)
jest.mock("@components/google-map", () => () => null)
jest.mock("next/router", () => ({ useRouter: jest.fn() }))

test("a rejected submission preserves the inquiry and allows a successful retry", async () => {
  const push = jest.fn().mockResolvedValue(true)
  useRouter.mockReturnValue({ locale: "en", push })
  const originalFetch = global.fetch
  global.fetch = jest
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true })
  try {
    const { container } = render(<ContactPage />)
    for (const [id, value] of Object.entries({
      name: "Test",
      email: "test@example.org",
      tel: "123",
      message: "Appointment inquiry",
    })) {
      fireEvent.change(container.querySelector("#" + id), { target: { value } })
    }
    const form = container.querySelector("form")
    fireEvent.submit(form)
    await screen.findByRole("alert")
    expect(container.querySelector("textarea")).toHaveValue(
      "Appointment inquiry",
    )
    expect(push).not.toHaveBeenCalled()
    fireEvent.submit(form)
    await waitFor(() => expect(push).toHaveBeenCalledWith("/thank-you"))
  } finally {
    global.fetch = originalFetch
  }
})
