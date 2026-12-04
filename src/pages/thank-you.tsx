import Link from "next/link"
import { useRouter } from "next/router"

import BasePage from "@components/base-page"
import { data as contact } from "@content/pages/contact-us"

const data = {
  en: {
    thank_you: "Thank you!",
    home: "Back to the homepage",
  },
  hu: {
    thank_you: "Köszönjük!",
    home: "Vissza a főoldalra",
  },
  de: {
    thank_you: "Dankeschön!",
    home: "Zurück zur Startseite",
  },
}

export default function Home() {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <BasePage
      title={content.thank_you}
      meta_description={content.thank_you}
      noIndex
    >
      <div className="mx-auto max-w-xl px-5 pb-16 pt-6 sm:px-8 lg:pt-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          {content.thank_you}
        </h1>
        <p className="mt-3 leading-relaxed text-gray-700">
          {contact[locale].sent}
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-sm text-sky-800 underline underline-offset-2 hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          {content.home}
        </Link>
      </div>
    </BasePage>
  )
}
