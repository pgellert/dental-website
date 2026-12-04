import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"

import { data } from "@content/components/hero"

import { clinicDirectionsUrl } from "./google-map"
import { ImageSlider } from "./image-slider"
import clinicianPortrait from "../../public/img/DR-Peresztegi-Szabolcs.jpeg"
import clinicianInClinic from "../../public/img/dr-peresztegi-szabolcs-fogorvosi-szek.jpeg"
import carousel1 from "../../public/img/smiling-woman-white-teeth-1.jpg"
import carousel2 from "../../public/img/smiling-woman-white-teeth-2.jpg"
import carousel3 from "../../public/img/smiling-woman-white-teeth-3.jpg"

const images = [
  { image: carousel1, priority: true },
  { image: carousel2, priority: false },
  { image: carousel3, priority: false },
]
const heroLinkFocus =
  "touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:focus-visible:outline-sky-300"

export default function Hero() {
  const { locale } = useRouter()
  const content = data[locale]
  if (locale === "hu") return <HungarianHero />

  return (
    <>
      <ImageSlider images={images} indicators objectFit="cover" />
      <div className="md:flex md:flex-wrap lg:flex-nowrap w-full">
        <div className="w-full mt-3 flex shrink flex-wrap items-center">
          <div className="px-4 w-full">
            <h1 className="text-balance text-center text-3xl font-medium leading-tight tracking-tight text-gray-800 dark:text-white lg:text-4xl lg:leading-tight xl:text-6xl xl:leading-tight">
              {content.title}
            </h1>
            <p className="py-5 text-base text-center leading-snug text-gray-500 dark:text-gray-300 lg:text-xl xl:text-2xl">
              {content.subtitle}
            </p>
          </div>
          <div className="w-full">
            <CTAButtons />
          </div>
        </div>
      </div>
    </>
  )
}

function HungarianHero() {
  return (
    <div className="mx-auto max-w-sm px-6 pt-3 md:grid md:max-w-6xl md:grid-cols-2 md:items-center md:gap-8 md:px-8 md:py-8 lg:gap-14 lg:py-12">
      <div className="min-w-0">
        <h1 className="text-balance text-3xl font-medium leading-tight tracking-tight text-gray-800 dark:text-white md:text-4xl lg:text-5xl">
          Magánfogorvos Győrben
        </h1>
        <Link
          href="/about-us"
          className={`mt-4 inline-flex items-center gap-3 rounded-sm text-gray-800 hover:text-sky-800 dark:text-gray-100 dark:hover:text-sky-200 ${heroLinkFocus}`}
        >
          <Image
            src={clinicianPortrait}
            alt=""
            sizes="64px"
            className="h-16 w-16 shrink-0 rounded-md object-cover object-top md:hidden"
          />
          <span>
            <span
              className="block font-semibold underline underline-offset-2"
              translate="no"
            >
              Dr. Peresztegi Szabolcs
            </span>
            <span className="block text-sm">
              Fogorvos, <span translate="no">Perident Fogászat</span>
            </span>
          </span>
        </Link>
        <div className="mt-5 grid gap-2 lg:flex lg:flex-wrap lg:gap-3">
          <Link
            href="/contact-us"
            className={`rounded-md bg-sky-700 px-4 py-3 text-center font-semibold text-white hover:bg-sky-800 active:bg-sky-900 ${heroLinkFocus}`}
          >
            Időpontkérés
          </Link>
          <a
            href="tel:+36205675678"
            className={`rounded-md border border-sky-700 px-4 py-3 text-center font-semibold text-sky-800 hover:bg-sky-50 active:bg-sky-100 dark:border-sky-300 dark:text-sky-200 dark:hover:bg-sky-950 ${heroLinkFocus}`}
          >
            Hívás: +36 20 567 5678
          </a>
        </div>
        <p className="mt-4 text-sm text-gray-700 dark:text-gray-200">
          9024 Győr, Nagy Imre út 93.
        </p>
        <a
          href={clinicDirectionsUrl}
          className={`inline-flex min-h-[44px] items-center rounded-sm pr-3 text-sm font-medium text-sky-800 underline underline-offset-2 hover:text-sky-950 dark:text-sky-200 dark:hover:text-white ${heroLinkFocus}`}
        >
          Útvonaltervezés
        </a>
      </div>
      <Image
        src={clinicianInClinic}
        alt="Dr. Peresztegi Szabolcs a győri Perident rendelőben"
        sizes="(max-width: 1152px) 50vw, 520px"
        className="hidden aspect-[4/3] w-full rounded-lg object-cover object-top md:block"
      />
    </div>
  )
}

export function CTAButtons() {
  const { locale } = useRouter()
  const content = data[locale]
  return (
    <div className="place-items-center center mt-10 flex flex-col md:flex-row items-baseline justify-center gap-6 space-y-3 px-4 w-full xl:m-0 xl:flex-row xl:items-center xl:space-x-4 xl:space-y-0">
      <Link
        href="/contact-us"
        className="rounded-md bg-sky-600 px-8 py-4 text-center text-xl font-medium shadow-md text-white w-full md:w-auto"
      >
        {content.booking}
      </Link>

      <a
        href="tel:+36205675678"
        className="bg-grey-600 rounded-md border-2 border-sky-600 px-8 py-4 text-center text-xl font-medium text-sky-600 w-full md:w-auto"
      >
        {content.call}
      </a>
    </div>
  )
}
