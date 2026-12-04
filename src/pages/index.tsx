import React from "react"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"

import BasePage from "@components/base-page"
import Benefits from "@components/benefits"
import Dentist from "@components/dentist"
import Gallery from "@components/gallery"
import PeridentMap, { clinicDirectionsUrl } from "@components/google-map"
import Hero from "@components/hero"
import { Section } from "@components/sections"
import Services from "@components/services"
import Team from "@components/team"
import Testimonials from "@components/testimonials"
import { data } from "@content/pages"
import { data as contactData } from "@content/pages/contact-us"

import googleG from "../../public/img/google-g.png"

const clinicGoogleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Perident+Fog%C3%A1szat+Gy%C5%91r&query_place_id=ChIJpw5ysHbAa0cRda-ezVPzaq0"

const googleRating = { value: 4.7, count: 48, date: "2026-12-04" }

export default function Home() {
  const { locale } = useRouter()
  const content = data[locale]
  return (
    <div className="grayscale-0">
      <BasePage
        title={content.title}
        meta_description={content.meta_description}
        includeSchema={true}
      >
        <Hero />
        <Section title={content.services.title} anchor={"fogorvosi-kezelesek"}>
          <Services />
        </Section>
        {locale === "hu" ? (
          <Section
            title={data.hu.firstVisit.title}
            anchor="miert-a-perident-fogaszat"
          >
            <div className="mx-auto max-w-2xl px-6">
              <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-sky-800 dark:marker:text-sky-200">
                {data.hu.firstVisit.steps.map(({ title, description }) => (
                  <li key={title} className="pl-1">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {title}
                    </h3>
                    <p className="mt-1 text-gray-700 dark:text-gray-200">
                      {description}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-5 text-center">
                <Link
                  href="/contact-us"
                  className="inline-flex min-h-[44px] touch-manipulation items-center rounded-md bg-sky-700 px-5 py-2 font-semibold text-white hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:focus-visible:outline-sky-300"
                >
                  {data.hu.firstVisit.appointment}
                </Link>
              </div>
            </div>
          </Section>
        ) : (
          <Section
            title={data[locale].benefits.title}
            anchor="miert-a-perident-fogaszat"
          >
            <Benefits />
          </Section>
        )}
        <Section
          title={content.dentist.title}
          anchor={"dr-peresztegi-fogorvos-gyor"}
        >
          <Dentist />
        </Section>
        <Section title={content.team.title} anchor={"csapat"}>
          <Team />
        </Section>
        <Section title={content.gallery.title} anchor={"galeria"}>
          <Gallery />
        </Section>
        <Section title={content.map.title} anchor={"terkep"}>
          <div className="mx-auto max-w-xl px-6 text-center">
            <p className="font-medium text-gray-800 dark:text-gray-100">
              9024 Győr, Nagy Imre út 93.
            </p>
            <a
              href={clinicDirectionsUrl}
              className="inline-flex min-h-[44px] touch-manipulation items-center rounded-sm px-2 text-sm font-medium text-sky-800 underline underline-offset-2 hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-sky-200 dark:hover:text-white"
            >
              {contactData[locale].directions}
            </a>
            <PeridentMap className="mt-4 h-56 w-full rounded-md" defer />
          </div>
        </Section>
        <Section title={content.testimonials.title} anchor={"velemenyek"}>
          <div className="px-6 text-center">
            <p className="text-sm text-gray-800 dark:text-gray-100">
              <strong className="text-lg tabular-nums">
                {new Intl.NumberFormat(locale).format(googleRating.value)} / 5
              </strong>{" "}
              <span aria-hidden="true">·</span>{" "}
              {new Intl.NumberFormat(locale).format(googleRating.count)}{" "}
              {content.testimonials.reviewCountLabel}
            </p>
            <p className="mb-3 mt-1 text-xs text-gray-600 dark:text-gray-300">
              {content.testimonials.ratingDateLabel}{" "}
              <time dateTime={googleRating.date}>
                {new Intl.DateTimeFormat(locale, {
                  dateStyle: "long",
                  timeZone: "UTC",
                }).format(new Date(googleRating.date))}
              </time>
            </p>
            <a
              href={clinicGoogleMapsUrl}
              className="inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-sky-800 hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:border-gray-600 dark:text-sky-200 dark:hover:bg-slate-800 dark:focus-visible:outline-sky-300"
            >
              <Image src={googleG} alt="" width={24} height={24} />
              {content.testimonials.googleMapsLabel}
            </a>
          </div>
          <Testimonials />
        </Section>
      </BasePage>
    </div>
  )
}
