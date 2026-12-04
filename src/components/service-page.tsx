import React, { Fragment } from "react"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"
import ReactMarkdown from "react-markdown"
import rehypeRaw from "rehype-raw"

import Container from "@components/container"
import { CTAButtons } from "@components/hero"
import { data } from "@content/components/service-page"

import BasePage from "./base-page"
import Testimonials from "./testimonials"
import carousel2 from "../../public/img/smiling-woman-white-teeth-2.jpg"

export default function ServicePage({
  title,
  meta_description,
  markdown,
  image,
  image_alt = null,
  prioritizeContent = false,
}) {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <Fragment>
      <BasePage title={title} meta_description={meta_description}>
        <div className="flex gap-8 flex-col lg:flex-row">
          <div
            className={
              prioritizeContent
                ? "hidden overflow-hidden rounded-lg lg:mt-12 lg:block lg:w-1/3 lg:self-start"
                : "overflow-hidden lg:h-96 float w-full lg:mt-32 lg:w-1/3 lg:border-8 lg:shadow-2xl lg:border-sky-600"
            }
          >
            <Image
              src={image || carousel2}
              alt={image_alt || title}
              sizes={
                prioritizeContent
                  ? "(min-width: 1024px) 25vw, 1px"
                  : "(max-width: 420px) 100vw, 400px"
              }
              className={
                prioritizeContent
                  ? "w-full object-cover"
                  : "w-full lg:h-96 object-cover"
              }
              priority={!prioritizeContent}
              fetchPriority={prioritizeContent ? undefined : "high"}
            />
          </div>

          <Container className="w-full">
            <Content
              markdown={markdown}
              prioritizeContent={prioritizeContent}
            />
            {CTAButtons()}
          </Container>
        </div>
        <Testimonials />
      </BasePage>
    </Fragment>
  )
}

export function Content({ markdown, prioritizeContent = false }) {
  return (
    <article
      className={`p-4 prose prose-stone prose-img:rounded-xl lg:prose-lg prose-p:leading-relaxed ${
        prioritizeContent ? "mx-auto" : "max-w-none prose-p:text-justify"
      }`}
    >
      <ReactMarkdown
        rehypePlugins={[rehypeRaw]}
        components={{
          a: ({ href, className, children }) => {
            return (
              <Link href={href as string} className={className}>
                {children}
              </Link>
            )
          },
          p: (paragraph) => {
            const { node } = paragraph

            const firstChild = node.children[0] as any

            if (firstChild.tagName === "img") {
              const image = firstChild
              const metastring = image.properties.alt
              const alt = metastring?.replace(/ *\{[^)]*\} */g, "")
              const metaWidth = metastring.match(/{([^}]+)x/)
              const metaHeight = metastring.match(/x([^}]+)}/)
              const width = metaWidth ? metaWidth[1] : "768"
              const height = metaHeight ? metaHeight[1] : "432"
              const isPriority = metastring?.toLowerCase().match("{priority}")
              const hasCaption = metastring?.toLowerCase().includes("{caption:")
              const caption = metastring?.match(/{caption: (.*?)}/)?.pop()

              return (
                <div className="postImgWrapper">
                  <Image
                    src={image.properties.src}
                    width={width}
                    height={height}
                    className="postImg"
                    alt={alt}
                    priority={isPriority}
                  />
                  {hasCaption ? (
                    <div className="caption" aria-label={caption}>
                      {caption}
                    </div>
                  ) : null}
                </div>
              )
            }
            return <p>{paragraph.children}</p>
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  )
}
