import BasePage from "@components/base-page"
import { Content } from "@components/service-page"
import { markdownContent } from "lib/markdown"

const data = {
  en: {
    title: "Dr Szabolcs Peresztegi, dentist in Győr | Perident",
    meta_description:
      "Meet Dr Szabolcs Peresztegi at Perident Dentistry in Győr. Read about his professional background and experience in dental implantology.",
  },
  hu: {
    title: "Dr. Peresztegi Szabolcs fogorvos Győrben | Perident",
    meta_description:
      "Ismerje meg Dr. Peresztegi Szabolcsot, a győri Perident Fogászat fogorvosát, szakmai pályáját és implantológiai tapasztalatát.",
  },
  de: {
    title: "Dr. Szabolcs Peresztegi, Zahnarzt in Győr | Perident",
    meta_description:
      "Lernen Sie Dr. Szabolcs Peresztegi von der Zahnarztpraxis Perident in Győr und seinen beruflichen Werdegang in der Implantologie kennen.",
  },
}

export default function Home({ markdown, locale }) {
  const content = data[locale]
  return (
    <div>
      <BasePage
        title={content.title}
        meta_description={content.meta_description}
      >
        <div className="p-8 md:p-12">
          <Content markdown={markdown} />
        </div>
      </BasePage>
    </div>
  )
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      markdown: markdownContent(
        await require(`@markdowns/${locale}/about-us.md`),
      ),
      locale: locale,
    },
  }
}
