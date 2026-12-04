import { useRouter } from "next/router"

import { data, googleReviewLinks } from "@content/components/testimonials"

export default function Testimonials() {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <ul className="mt-8 flex gap-4 overflow-x-auto px-6 pb-6 snap-x snap-proximity md:justify-center md:flex-wrap">
      {content.testimonials.map((item) => {
        const reviewUrl = googleReviewLinks[item.name]

        return (
          <li
            key={item.name}
            className="w-64 max-w-[80vw] shrink-0 snap-center"
          >
            <figure className="flex h-full flex-col rounded-md bg-slate-100 p-5 dark:bg-slate-800">
              <blockquote className="text-sm leading-relaxed text-gray-800 dark:text-gray-100 lg:text-base">
                <p className="whitespace-pre-line">{item.text}</p>
              </blockquote>
              <figcaption className="mt-auto pt-3 text-sm font-medium text-gray-700 dark:text-gray-200">
                {reviewUrl ? (
                  <a
                    href={reviewUrl}
                    className="inline-flex min-h-[44px] touch-manipulation flex-wrap items-center gap-x-2 rounded-sm text-sky-800 hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:text-sky-200 dark:hover:text-white dark:focus-visible:outline-sky-300"
                  >
                    <span className="underline underline-offset-2">
                      {item.name}
                    </span>
                    <span className="text-xs">Google Maps</span>
                  </a>
                ) : (
                  item.name
                )}
              </figcaption>
            </figure>
          </li>
        )
      })}
    </ul>
  )
}
