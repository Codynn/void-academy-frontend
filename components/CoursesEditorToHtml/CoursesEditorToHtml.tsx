'use client'
import * as Content from './content'
import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  useContext,
  useState
} from 'react'
import { CourseContext } from './contextProvider/EditorToHtmlProvider'

export default function CoursesEditorToHtml({
  content,
  index,
  handlePrevPage,
  showInlineCodeBlocks = false
}: {
  content: any
  index: number
  handlePrevPage: () => void
  showInlineCodeBlocks?: boolean
}) {
  const {
    chapterData,
    ansState,
    setAnsState,
    setAnswerdata,
    answerData,
    ansOptionsRef,
    setAnswerData
  } = useContext(CourseContext)

  // const handleNext = () => {
  //   // answerData?.displayFullSection &&  setAnswerData(null);

  //   // if (page < chapterData?.content.length - 1 && ansState === "next") {
  //   //   setPage((prev: any) => prev + 1);
  //   // }

  //   if (ansState === "selected") {
  //     const selAnsIndex = answerData?.options.findIndex(
  //       (option: string) => option === answerData?.selectedAns
  //     );
  //     if (
  //       selAnsIndex !== undefined &&
  //       ansOptionsRef.current[selAnsIndex] &&
  //       ansOptionsRef.current
  //     ) {
  //       //@ts-ignore
  //       ansOptionsRef.current[selAnsIndex].style.opacity = "1";
  //     }

  //     if (answerData?.correctAns === answerData?.selectedAns)
  //       setAnsState("next");
  //     else setAnsState("unselected");
  //   }
  // };

  let continueBtnPosition = 0
  const renderCodePlaceholder = (block: any, label: string) => (
    <div
      key={block.id}
      className="w-full my-6 rounded-lg border border-dashed border-gray-300 dark:border-[#454545] bg-gray-50 dark:bg-[#1f1f1f] px-4 py-3 text-left"
    >
      <div className="text-sm font-semibold text-gray-900 dark:text-[#f5f5f5]">{label}</div>
      <p className="mt-1 text-xs text-gray-600 dark:text-[rgba(255,255,255,0.6)]">
        Use the editor on the right to complete this exercise.
      </p>
      {block?.data?.language && (
        <div className="mt-2 inline-flex items-center rounded-md border border-gray-200 dark:border-[#454545] bg-white dark:bg-[#1f1f1f] px-2 py-1 text-[11px] font-medium text-gray-700 dark:text-[rgba(255,255,255,0.7)]">
          {block.data.language}
        </div>
      )}
    </div>
  )

  return (
    <>
      {content?.blocks?.map(function (block: any, i: number) {
        switch (block.type) {
          case 'heading':
            return (
              <Content.Heading key={block.id} id={block.id} data={block.data} />
            )
            break

          case 'MCQs':
            return (
              Boolean(setAnsState) &&
              Boolean(setAnswerData) &&
              Boolean(ansOptionsRef) && (
                <Content.MCQs
                  key={block.id}
                  id={block.id}
                  data={block.data}
                  //@ts-ignore
                  setAnsState={setAnsState}
                  //@ts-ignore
                  setAnswerData={setAnswerData}
                  //@ts-ignore
                  ansOptionsRef={ansOptionsRef}
                ></Content.MCQs>
              )
            )
          case 'extraCues':
            return (
              <Content.ExtraCues
                key={block.id}
                index={index}
                id={block.id}
                data={block.data}
                setAnswerData={setAnswerData}
              />
            )
          case 'fillInTheBlanks':
            return (
              Boolean(setAnsState) &&
              Boolean(setAnswerData) &&
              Boolean(ansOptionsRef) && (
                <Content.FillInTheBlanks
                  key={block.id}
                  id={block.id}
                  data={block.data}
                  //@ts-ignore
                  setAnsState={setAnsState}
                  //@ts-ignore
                  setAnswerData={setAnswerData}
                  //@ts-ignore
                  ansOptionsRef={ansOptionsRef}
                ></Content.FillInTheBlanks>
              )
            )

          case 'paragraph':
            return (
              <Content.Paragraph
                key={block.id}
                id={block.id}
                data={block.data}
              />
            )
            break

          case 'simpleImage':
            return (
              <Content.SimpleImage
                key={block.id}
                id={block.id}
                data={block.data}
              />
            )
            break

          case 'raw': //RAW HTML
            return (
              <Content.RawHtml key={block.id} id={block.id} data={block.data} />
            )
            break

          case 'code':
            return (
              <Content.Code key={block.id} id={block.id} data={block.data} />
            )
            break
          case 'list':
            return (
              <Content.List key={block.id} id={block.id} data={block.data} />
            )
            break
          case 'table':
            return (
              <Content.Table key={block.id} id={block.id} data={block.data} />
            )
          case 'delimiter':
            return <Content.Delimiter key={block.id} id={block.id} />

          case 'ImgAndContent':
            return (
              <Content.ImgAndContent
                key={block.id}
                id={block.id}
                data={block.data}
              />
            )

          case 'congratulationPage':
            console.log('congratulationPage')
            return <Content.FinalPage key={block.id} />

          case 'TryItYourself':
            return showInlineCodeBlocks
              ? <Content.TryItYourself key={block.id} id={block.id} data={block.data} index={index} showSecondaryActions={false} />
              : renderCodePlaceholder(block, 'Try it yourself')

          case 'CodeRunner':
            return showInlineCodeBlocks
              ? <Content.TryItYourself key={block.id} id={block.id} data={block.data} index={index} showSecondaryActions={false} />
              : renderCodePlaceholder(block, 'Code Runner')

          case 'matchTheFollowing':
            return <Content.MatchFollowing key={block?.id} data={block?.data} />

          case 'ContinueBtn':
            continueBtnPosition += 1
            const type =
              continueBtnPosition === 1
                ? 'first'
                : continueBtnPosition > 1
                  ? 'middle'
                  : 'invalid'
            return (
              <Content.ContinueBtn
                key={block.id}
                type={type}
                data={block.data}
              />
            )

          case 'draggable':
            return <Content.Draggable key={block.id} data={block.data} />

          case 'HTMLTryYourself':
            return <Content.HTMLTryYourself key={block.id} data={block.data} />

          case 'TrueOrFalse':
            return <Content.TrueFalse key={block.id} data={block.data} />
          case 'youtube':
            return <Content.YouTubeVideo key={block.id} url={block.data?.url} />
          
          case 'multipleBlanks':
            return <Content.MultipleBlanks key={block.id} data={block.data} index={index} />

          default:
            return (
              <Content.Default key={block.id} id={block.id} data={block.data} />
            )
        }
      })}
    </>
  )
}
