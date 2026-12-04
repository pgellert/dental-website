import React, { useState } from "react"

import { faCircleArrowRight } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"

import { data } from "@content/components/services"

import Container from "./container"
import carousel2 from "../../public/img/smiling-woman-white-teeth-2.jpg"

export default function Services(props) {
  const { locale } = useRouter()
  const content = data[locale]

  const [selectedIndex, setSelectedIndex] = useState(0)

  return (
    <>
      <Container className="m-0 p-0 lg:mx-auto">
        <div className="mx-auto divide-y divide-sky-200 bg-sky-50 py-5 text-gray-700 dark:divide-slate-700 dark:bg-slate-900 dark:text-gray-200 md:w-3/5 md:p-10">
          <ul className="mb-4 flex w-full flex-wrap justify-center gap-1 px-2">
            {content.bullets.map((item, index) => (
              <li key={index}>
                <button
                  type="button"
                  aria-pressed={selectedIndex === index}
                  onClick={() => setSelectedIndex(index)}
                  className={`min-h-[44px] touch-manipulation rounded-full px-3 text-sm font-medium hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:hover:bg-slate-700 dark:focus-visible:outline-sky-300 ${selectedIndex === index ? "bg-sky-100 text-sky-950 ring-1 ring-inset ring-sky-600 dark:bg-slate-700 dark:text-white dark:ring-sky-300" : ""}`}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
          <div className="px-4 pt-5">
            {content.bullets.map((item, index) => (
              <div
                key={index}
                className={`${selectedIndex === index ? "" : "hidden"} space-y-3 text-left`}
              >
                <ServiceImage
                  image={item.image}
                  title={item.title}
                  link={item.link}
                />
                <p className="whitespace-pre-wrap px-2">{item.desc}</p>
                <LearnMore
                  text={item.linkLabel ?? content.learn_more}
                  link={item.link}
                  title={item.title}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  )
}

function ServiceImage({ image, title, link }) {
  return (
    <figure className="relative max-w-sm mx-auto">
      <Link href={link} title={title}>
        <Image
          className="brightness-75 rounded-md shadow-sm h-48"
          src={image || carousel2}
          sizes="(max-width: 420px) 100vw, 400"
          style={{ width: "100%", objectFit: "cover" }}
          alt={title}
        />
      </Link>
      <figcaption className="absolute px-4 text-lg text-white bottom-4">
        <h3 className="font-medium tracking-tight uppercase">{title}</h3>
      </figcaption>
    </figure>
  )
}

function LearnMore({ text, link, title }) {
  return (
    <Link
      title={title}
      href={link}
      className="flex min-h-[44px] touch-manipulation items-center gap-2 rounded-sm px-2 font-medium text-sky-800 underline underline-offset-2 hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700 dark:text-sky-200 dark:hover:text-white dark:focus-visible:outline-sky-300"
    >
      <ArrowIcon />
      <span>{text}</span>
    </Link>
  )
}

function ArrowIcon() {
  return React.cloneElement(<FontAwesomeIcon icon={faCircleArrowRight} />, {
    className: "w-6 h-6 flex-shrink-0 text-emerald-400",
  })
}
