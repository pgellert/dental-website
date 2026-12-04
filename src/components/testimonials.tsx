import { useRouter } from "next/router"

import { data } from "@content/components/testimonials"

export default function Testimonials() {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <ul className="mt-8 flex gap-4 overflow-x-auto px-6 pb-6 snap-x snap-proximity md:justify-center md:flex-wrap">
      {content.testimonials.map((item, index) => (
        <li key={index} className="w-64 max-w-[80vw] shrink-0 snap-center">
          <figure className="flex h-full flex-col rounded-md bg-slate-100 p-5 dark:bg-slate-800">
            <blockquote className="text-sm leading-relaxed text-gray-800 dark:text-gray-100 lg:text-base">
              <p>{item.text}</p>
            </blockquote>
            <figcaption className="mt-auto pt-3 text-sm font-medium text-gray-700 dark:text-gray-200">
              {item.name}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
