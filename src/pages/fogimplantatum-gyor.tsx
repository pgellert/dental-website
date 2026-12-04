import Link from "next/link"

import ServicePage from "@components/service-page"
import { markdownContent } from "lib/markdown"

import dentalImplants from "../../public/img/dental-implants.jpg"
import dentistPortrait from "../../public/img/dr-peresztegi-szabolcs-fogorvosi-szek.jpeg"

const data = {
  en: {
    title: "Dental Implants in Gyor | Perident Dentistry",
    meta_description:
      "Dental Implant Győr - Dr. Peresztegi Szabolcs 20+ years of experience, 3D CBCT planning, Guarantee, Free consultation, Nobel & Straumann implant.",
    image_alt: "Dental implant placement in Győr at the Perident Dental Clinic",
  },
  hu: {
    title: "Fogimplantátum Győr | Perident Fogászat",
    meta_description:
      "Kérjen időpontot ingyenes implantációs konzultációra Dr. Peresztegi Szabolcs győri rendelőjébe.",
    image_alt: "Dr. Peresztegi Szabolcs a győri Perident rendelőben",
  },
  de: {
    title: "Zahnimplantate in Györ | Zahnarztpraxis Perident",
    meta_description:
      "Zahnimplantat Győr – Dr. Peresztegi Szabolcs. Über 20 Jahre Erfahrung, 3D CBCT, Garantie, kostenlose Beratung, Nobel & Straumann-Implantat.",
    image_alt: "Zahnimplantation in Győr in der Perident Zahnklinik",
  },
}

export default function Home({ markdown, locale }) {
  const content = data[locale]
  const isHungarian = locale === "hu"
  return (
    <ServicePage
      title={content.title}
      markdown={markdown}
      meta_description={content.meta_description}
      image={isHungarian ? dentistPortrait : dentalImplants}
      image_alt={content.image_alt}
      prioritizeContent={isHungarian}
      intro={isHungarian ? <ImplantIntro /> : null}
      articleEnd={isHungarian ? <ImplantEnquiryActions /> : null}
    />
  )
}

function ImplantIntro() {
  return (
    <>
      <h1>Fogimplantátum Győrben</h1>
      <p>
        Hiányzik egy vagy több foga? Az ingyenes konzultáción megbeszéljük,
        szóba jöhet-e Önnél fogimplantátum.
      </p>
      <ImplantEnquiryActions />
    </>
  )
}

function ImplantEnquiryActions() {
  const actionClass =
    "inline-flex min-h-[44px] min-w-0 grow touch-manipulation items-center justify-center rounded-md border px-4 py-2 text-center text-base font-semibold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"

  return (
    <div className="not-prose my-5 flex max-w-[27rem] flex-wrap gap-3">
      <Link
        href="/contact-us?request=implant#enquiry"
        className={`${actionClass} basis-[11.5rem] border-sky-700 bg-sky-700 text-white hover:border-sky-800 hover:bg-sky-800`}
      >
        Konzultációt kérek
      </Link>
      <a
        href="tel:+36205675678"
        className={`${actionClass} basis-56 border-sky-700 bg-white text-sky-800 hover:bg-sky-50`}
      >
        Hívás: +36 20 567 5678
      </a>
    </div>
  )
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      markdown: markdownContent(
        await require(
          `@markdowns/${locale}/dental-services/cosmetic-dentistry/dental-implants.md`,
        ),
      ),
      locale: locale,
    },
  }
}
