import React, { useEffect, useState } from "react"

import { Inter } from "next/font/google"
import Head from "next/head"
import { useRouter } from "next/router"
import Script from "next/script"
import CookieConsent, { getCookieConsentValue } from "react-cookie-consent"

import Footer from "@components/footer"
import Navbar from "@components/navbar"
import { data } from "@content/components/base-page"
import { data as testimonials } from "@content/components/testimonials"
import { clinicHours } from "lib/clinic-hours"
import { generateLocalUrl } from "lib/domain"

import { ScrollToTopButton } from "./scroll-up-button"

const inter = Inter({ subsets: ["latin"] })
const skipLinkLabel = {
  en: "Skip to main content",
  hu: "Ugrás a fő tartalomhoz",
  de: "Zum Hauptinhalt springen",
}
const consentButtonClass =
  "min-h-[44px] rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"

export default function BasePage({
  title,
  meta_description,
  children,
  includeSchema = false,
  noIndex = false,
}) {
  const { asPath, locale, locales } = useRouter()
  const content = data[locale]
  const pagePath = asPath.split(/[?#]/, 1)[0]

  const gtm_id = process.env["NEXT_PUBLIC_GTM_ID"] || "GTM-P8PLXT8"

  const [consentGiven, setConsentGiven] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setConsentGiven("true" === getCookieConsentValue())
    }, 0)

    return () => {
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div>
      <Head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
        <meta property="og:title" content={title} />
        {meta_description === undefined ? (
          <></>
        ) : (
          <meta property="og:description" content={meta_description} />
        )}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={urlForLocale(asPath, locale)} />
        <meta
          property="og:image"
          content="https://www.fogaszatgyor.hu/img/fogorvos-gyor-16x9.jpg"
        />
        <meta property="og:image:height" content="4460" />
        <meta property="og:image:width" content="2509" />
        <meta property="og:locale" content={ogLocale(locale)} />
        <meta property="fb:pages" content="fogaszatgyor" />
        <meta property="twitter:card" content="summary" />
        <meta property="twitter:title" content={title} />
        <meta
          property="twitter:description"
          content={meta_description || title}
        />
        <title>{title}</title>

        {meta_description ? (
          <meta name="description" content={meta_description} />
        ) : (
          <></>
        )}
        <meta name="keywords" content={content.keywords} />
        {noIndex ? (
          <meta name="robots" content="noindex" />
        ) : (
          <link rel="canonical" href={urlForLocale(pagePath, locale)} />
        )}
        {!noIndex &&
          locales.map((loc) => {
            return (
              <link
                key={loc}
                rel="alternate"
                hrefLang={loc}
                href={urlForLocale(pagePath, loc)}
              />
            )
          })}

        {includeSchema ? (
          <script
            key="structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structured_data),
            }}
          />
        ) : (
          <></>
        )}
      </Head>
      {consentGiven && (
        <Script id="perident-gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer',${JSON.stringify(gtm_id)});`}
        </Script>
      )}
      <div className={`mx-0 antialiased xl:mx-12 ${inter.className}`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-sky-800 focus:px-4 focus:py-3 focus:text-white"
        >
          {skipLinkLabel[locale]}
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CookieConsent
          enableDeclineButton
          disableStyles
          onAccept={() => setConsentGiven(true)}
          containerClasses="fixed inset-x-0 z-50 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-gray-300 bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-sm text-gray-800 sm:px-8"
          buttonWrapperClasses="flex flex-wrap gap-2"
          buttonClasses={consentButtonClass}
          declineButtonClasses={consentButtonClass}
          buttonText={content.cookie.accept}
          declineButtonText={content.cookie.decline}
          ariaAcceptLabel={content.cookie.accept}
          ariaDeclineLabel={content.cookie.decline}
        >
          {content.cookie.description}
        </CookieConsent>
        <ScrollToTopButton />
      </div>
    </div>
  )
}

function urlForLocale(asPath, loc) {
  return generateLocalUrl(asPath, loc)
}

function ogLocale(loc) {
  if (loc == "hu") {
    return "hu_HU"
  } else if (loc == "en") {
    return "en_UK"
  } else {
    return "de_DE"
  }
}

const structured_data = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Perident - Implantológia és Esztétikai Fogászat",
  description:
    "Győri fogorvosi rendelő, amelynek specialitása a fogászati implantáció, fogpótlás.",
  telephone: "+36205675678",
  email: "perident1@gmail.com",
  url: "https://www.fogaszatgyor.hu/",
  image: [
    "https://www.fogaszatgyor.hu/img/fogorvos-gyor-1x1.jpg",
    "https://www.fogaszatgyor.hu/img/fogorvos-gyor-4x3.jpg",
    "https://www.fogaszatgyor.hu/img/fogorvos-gyor-16x9.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "HU",
    addressLocality: "Győr",
    addressRegion: "Győr-Moson-Sopron",
    postalCode: "9024",
    streetAddress: "Nagy Imre út 93.",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "47.6663",
    longitude: "17.6449",
  },
  priceRange: "$$",
  openingHoursSpecification: clinicHours.flatMap((entry) =>
    "opens" in entry
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: entry.day[0].toUpperCase() + entry.day.slice(1),
            opens: entry.opens,
            closes: entry.closes,
          },
        ]
      : [],
  ),
  review: testimonials["hu"].testimonials.map((item) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: item.name,
    },
    datePublished: item.date,
    reviewBody: item.text,
  })),
}
