import { faLinkedin } from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Image from "next/image"
import { useRouter } from "next/router"

import { data } from "@content/components/team"

export default function Team() {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <ul className="mx-auto grid max-w-xl grid-cols-2 gap-3 px-5 sm:gap-6">
      {content.members.map((item) => (
        <TeamMember
          key={item.name}
          image={item.image}
          name={item.name}
          title={item.title}
          linkedinLink={item.linkedin}
        />
      ))}
    </ul>
  )
}

function TeamMember({ image, name, title, linkedinLink }) {
  return (
    <li className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
      <Image
        src={image}
        sizes="(max-width: 576px) 50vw, 256px"
        alt=""
        className="aspect-[4/5] w-full object-cover"
      />

      <div className="p-3 sm:p-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 sm:text-lg">
          {name}
        </h3>
        <p className="mt-1 text-sm text-gray-700 dark:text-gray-200">{title}</p>
        {linkedinLink && (
          <a
            href={linkedinLink}
            className="inline-flex min-h-[44px] touch-manipulation items-center gap-1 rounded-sm text-xs font-medium text-sky-800 underline hover:text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700 dark:text-sky-200"
            aria-label={`LinkedIn: ${name}`}
          >
            <FontAwesomeIcon
              icon={faLinkedin}
              className="h-4 w-4"
              aria-hidden="true"
            />
            LinkedIn
          </a>
        )}
      </div>
    </li>
  )
}
