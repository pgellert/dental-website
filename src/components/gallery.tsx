import { useRouter } from "next/router"

import { ImageSlider } from "./image-slider"
import szabolcsImg from "../../public/img/dr-peresztegi-szabolcs-fogorvosi-szek.jpeg"
import insideImg from "../../public/img/fogaszati-rendelo-kulter.jpeg"
import outsideImg from "../../public/img/fogorvosi-rendelo-belter.jpeg"
import inside2Img from "../../public/img/fogorvosi-rendelo-varo.jpeg"
import gyorImg from "../../public/img/gyor-fogorvos.jpeg"
import gyor2Img from "../../public/img/gyor.jpeg"
import assistantImg from "../../public/img/kinga-asszisztens.jpeg"

const images = [
  {
    image: outsideImg,
    hu: "A rendelő belső tere",
    en: "Inside the clinic",
    de: "Innenansicht der Praxis",
  },
  {
    image: insideImg,
    hu: "A rendelő épülete",
    en: "The clinic building",
    de: "Das Praxisgebäude",
  },
  {
    image: inside2Img,
    hu: "A rendelő várója",
    en: "Clinic waiting room",
    de: "Wartezimmer der Praxis",
  },
  {
    image: gyorImg,
    hu: "Városkép Győrben",
    en: "A view of Győr",
    de: "Stadtansicht von Győr",
  },
  {
    image: gyor2Img,
    hu: "Városkép Győrben",
    en: "A view of Győr",
    de: "Stadtansicht von Győr",
  },
  {
    image: szabolcsImg,
    hu: "Dr. Peresztegi Szabolcs a rendelőben",
    en: "Dr. Szabolcs Peresztegi at the clinic",
    de: "Dr. Szabolcs Peresztegi in der Praxis",
  },
  {
    image: assistantImg,
    hu: "Mehrmann Kinga, fogászati asszisztens",
    en: "Kinga Mehrmann, dental assistant",
    de: "Kinga Mehrmann, Zahnmedizinische Assistentin",
  },
]
const localizedImages = Object.fromEntries(
  ["hu", "en", "de"].map((locale) => [
    locale,
    images.map((item) => ({
      image: item.image,
      alt: item[locale],
      priority: false,
    })),
  ]),
)

export default function Gallery() {
  const { locale } = useRouter()
  return (
    <div className="mx-auto max-w-xl px-5">
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
        <ImageSlider
          images={localizedImages[locale]}
          indicators={false}
          objectFit="contain"
        />
      </div>
    </div>
  )
}
