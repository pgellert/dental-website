import Link from "next/link"
import { useRouter } from "next/router"

import { data } from "@content/components/dentist"

import Container from "./container"

export default function Dentist() {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <Container className="flex place-content-center">
      <div
        className={
          locale === "hu"
            ? "w-full max-w-xl space-y-3 px-5 text-left text-gray-800"
            : "text-center p-5 prose w-full lg:prose-xl lg:w-4/5 lg:px-12"
        }
      >
        {content.paragraphs.map((parag, index) => {
          return (
            <p key={index} className="leading-normal dark:text-gray-300">
              {parag}
            </p>
          )
        })}
        {locale === "hu" && (
          <Link
            href="/about-us"
            className="inline-flex min-h-[44px] touch-manipulation items-center rounded-sm font-medium text-sky-800 underline underline-offset-2 hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:text-sky-200 dark:hover:text-white dark:focus-visible:outline-sky-300"
          >
            {data.hu.profileLabel}
          </Link>
        )}
      </div>
    </Container>
  )
}
