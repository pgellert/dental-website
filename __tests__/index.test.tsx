import { render, screen } from "@testing-library/react"

import Home from "../src/pages/index"

describe("Home", () => {
  it("renders the primary phone CTA", () => {
    render(<Home />)

    expect(
      screen.getByRole("heading", { name: "Magánfogorvos Győrben" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "Hívás: +36 20 567 5678" })
    ).toHaveAttribute("href", "tel:+36205675678")
  })
})
