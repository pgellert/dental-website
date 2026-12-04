import React, { Fragment, type ReactNode } from "react"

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
  intro = null as ReactNode,
  articleEnd = null as ReactNode,
}) {
  const { locale } = useRouter()
  const content = data[locale]

  return (
    <Fragment>
      <BasePage title={title} meta_description={meta_description}>
        <div
          className={
            prioritizeContent
              ? "mx-auto max-w-6xl lg:grid lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:items-start lg:gap-8 lg:px-8"
              : "flex gap-8 flex-col lg:flex-row"
          }
        >
          <div
            className={
              prioritizeContent
                ? "hidden overflow-hidden rounded-lg lg:mt-6 lg:block"
                : "overflow-hidden lg:h-96 float w-full lg:mt-32 lg:w-1/3 lg:border-8 lg:shadow-2xl lg:border-sky-600"
            }
          >
            <Image
              src={image || carousel2}
              alt={image_alt || title}
              sizes={
                prioritizeContent
                  ? "(min-width: 1024px) 256px, 1px"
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

          <Container className="min-w-0 w-full">
            <Content
              markdown={markdown}
              prioritizeContent={prioritizeContent}
              intro={intro}
              articleEnd={articleEnd}
            />
            {!articleEnd && <CTAButtons />}
          </Container>
        </div>
        <Testimonials />
      </BasePage>
    </Fragment>
  )
}

export function Content({
  markdown,
  prioritizeContent = false,
  intro = null as ReactNode,
  articleEnd = null as ReactNode,
}) {
  return (
    <article
      className={`p-4 prose prose-stone prose-img:rounded-xl lg:prose-lg prose-p:leading-relaxed ${
        prioritizeContent
          ? "mx-auto prose-h1:mb-5 prose-h1:text-3xl prose-h1:leading-tight sm:prose-h1:text-4xl lg:prose-h1:text-5xl"
          : "max-w-none prose-p:text-justify"
      }`}
    >
      {intro}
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
      {articleEnd}
    </article>
  )
}
