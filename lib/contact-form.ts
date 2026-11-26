export const fieldLimits = {
  name: 150,
  email: 254,
  phone: 50,
  locale: 10,
  message: 5000,
}

export function isValidContactEmail(email: string) {
  return (
    email.length <= fieldLimits.email &&
    /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)
  )
}
