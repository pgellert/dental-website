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
  return (
    <ServicePage
      title={content.title}
      markdown={markdown}
      meta_description={content.meta_description}
      image={locale === "hu" ? dentistPortrait : dentalImplants}
      image_alt={content.image_alt}
      prioritizeContent={locale === "hu"}
    />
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
