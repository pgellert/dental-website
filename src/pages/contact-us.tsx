import React, { useRef, useState } from "react"

import Link from "next/link"
import { useRouter } from "next/router"

import BasePage from "@components/base-page"
import PeridentMap, { clinicDirectionsUrl } from "@components/google-map"
import { global_data } from "@content/global"
import { data } from "@content/pages/contact-us"

import { clinicHours } from "../../lib/clinic-hours"
import { fieldLimits, isValidContactEmail } from "../../lib/contact-form"

const clinicPhone = "+36 20 567 5678"
const clinicPhoneLink = "tel:+36205675678"
const linkStyle =
  "rounded-sm text-sky-800 underline underline-offset-2 hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
const fieldStyle =
  "w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base text-gray-900 shadow-sm focus:border-sky-700 focus:ring-2 focus:ring-sky-600"
const labelStyle = "mb-1.5 block text-sm font-semibold text-gray-800"

export default function ContactPage() {
  const { locale } = useRouter()
  const content = data[locale]
  const global = global_data[locale]

  return (
    <BasePage
      title={content.meta_title}
      meta_description={content.meta_description}
    >
      <div className="mx-auto max-w-5xl px-5 pb-12 pt-3 sm:px-8 lg:pt-8">
        <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight text-gray-900 md:text-4xl">
          {content.contact_us}
        </h1>
        <a
          href={clinicPhoneLink}
          className="mt-4 inline-flex min-h-[44px] touch-manipulation items-center gap-2 rounded-md border border-sky-700 px-4 py-2 font-semibold text-sky-800 hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          {content.call}{" "}
          <span className="whitespace-nowrap">{clinicPhone}</span>
        </a>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
          <EnquiryForm content={content} contact={global.contact} />
          <aside className="space-y-5 border-t border-gray-200 pt-5 text-gray-700 md:border-l md:border-t-0 md:pl-6 md:pt-1 lg:pl-8">
            <section>
              <h2 className="mb-1 font-semibold text-gray-900">
                {content.our_address}
              </h2>
              <p>9024 Győr, Nagy Imre út 93.</p>
              <a
                href={clinicDirectionsUrl}
                className={`inline-flex min-h-[44px] items-center ${linkStyle}`}
              >
                {content.directions}
              </a>
            </section>
            <section>
              <h2 className="mb-2 font-semibold text-gray-900">
                {global.opening_hours.title}
              </h2>
              <dl className="max-w-xs space-y-1 text-sm">
                {clinicHours.map((entry) => (
                  <div className="flex justify-between gap-3" key={entry.day}>
                    <dt>{global.opening_hours[entry.day]}</dt>
                    <dd className="tabular-nums">
                      {"opens" in entry
                        ? `${entry.opens.replace(/^0/, "")}–${entry.closes}`
                        : global.opening_hours.closed}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className="font-semibold text-gray-900">
                {global.contact.email}
              </h2>
              <a
                href="mailto:perident1@gmail.com"
                className={`inline-flex min-h-[44px] items-center ${linkStyle}`}
              >
                perident1@gmail.com
              </a>
            </section>
            <PeridentMap className="h-56 w-full rounded-md" defer />
          </aside>
        </div>
      </div>
    </BasePage>
  )
}

function EnquiryForm({ content, contact }) {
  const router = useRouter()
  const implantConsultation = router.query?.request === "implant"
  const [error, setError] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")
  const submissionStarted = useRef(false)

  async function handleOnSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionStarted.current) return

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name")).trim()
    const phone = String(formData.get("phone")).trim()
    const email = String(formData.get("email")).trim()
    const message = String(formData.get("message")).trim()

    if (!name || !phone || (email && !isValidContactEmail(email))) {
      setError(content.invalid_fields)
      return
    }

    submissionStarted.current = true
    setError("")
    setStatus("sending")
    try {
      const response = await fetch("/api/form-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          locale: router.locale,
          request: implantConsultation ? "implant" : undefined,
        }),
      })
      if (!response.ok) throw new Error("Unconfirmed submission")
    } catch {
      submissionStarted.current = false
      setError(content.send_error)
      setStatus("idle")
      return
    }

    setStatus("sent")
    // Keep the inline confirmation available if navigation fails after delivery.
    void router.push("/thank-you").catch(() => {})
  }

  return (
    <form
      id="enquiry"
      method="post"
      className="scroll-mt-4 rounded-lg border border-sky-200 bg-sky-50/50 p-4 sm:p-6"
      aria-labelledby="enquiry-heading"
      aria-describedby="callback-explanation"
      onSubmit={handleOnSubmit}
    >
      <h2 id="enquiry-heading" className="text-xl font-semibold text-gray-900">
        {implantConsultation
          ? content.implant_consultation
          : content.request_callback}
      </h2>
      <p
        id="callback-explanation"
        className="mt-1.5 text-sm leading-relaxed text-gray-700"
      >
        {content.callback_explanation}
      </p>
      <fieldset disabled={status !== "idle"} className="mt-4 space-y-4">
        <div>
          <label htmlFor="name" className={labelStyle}>
            {contact.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={fieldLimits.name}
            required
            className={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="tel" className={labelStyle}>
            {contact.phone}
          </label>
          <input
            id="tel"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={fieldLimits.phone}
            required
            className={fieldStyle}
          />
        </div>
        <details>
          <summary className={`w-fit cursor-pointer py-3 text-sm ${linkStyle}`}>
            {content.add_details}
          </summary>
          <div className="mt-2 space-y-4">
            <div>
              <label htmlFor="message" className={labelStyle}>
                {content.message}{" "}
                <span className="font-normal">({content.optional})</span>
              </label>
              <p
                id="message-hint"
                className="mb-1.5 text-sm leading-snug text-gray-700"
              >
                {content.message_hint}
              </p>
              <textarea
                id="message"
                name="message"
                maxLength={fieldLimits.message}
                aria-describedby="message-hint"
                rows={3}
                className={`${fieldStyle} resize-y`}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelStyle}>
                {contact.email}{" "}
                <span className="font-normal">({content.optional})</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                maxLength={fieldLimits.email}
                className={fieldStyle}
              />
            </div>
          </div>
        </details>
        <button
          className="min-h-[44px] w-full touch-manipulation rounded-md bg-sky-700 px-4 py-2 font-semibold text-white hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-default disabled:bg-sky-800"
          type="submit"
        >
          {status === "sending" ? content.sending : content.request_callback}
        </button>
      </fieldset>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-800">
          {error}
          {error === content.send_error && (
            <>
              {" "}
              <a href={clinicPhoneLink} className={linkStyle}>
                {clinicPhone}
              </a>
            </>
          )}
        </p>
      )}
      <p
        role="status"
        className={status === "sent" ? "mt-3 text-sm text-gray-800" : "sr-only"}
      >
        {status === "sent"
          ? content.sent
          : status === "sending"
            ? content.sending
            : ""}
      </p>
      <p className="mt-3 text-sm text-gray-700">
        <Link href="/privacy-policy" className={linkStyle}>
          {content.privacy_policy}
        </Link>
      </p>
    </form>
  )
}
