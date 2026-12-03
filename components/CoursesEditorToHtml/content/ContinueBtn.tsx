import React, {
  RefObject,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'
import { CourseContext } from '../contextProvider/EditorToHtmlProvider'
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams
} from 'next/navigation'
import { useRegisterProgress } from '@/services/Rquery/CourseQuery'
import { isSucceedingElNextBtn } from '../utils'
import useAudio from '../audio/Audios'
import { cn } from '@/lib/utils'

export function ContinueBtn({
  data,
  type
}: {
  data: any
  type: 'first' | 'middle' | 'invalid'
}) {
  const { buttonAudio } = useAudio()
  const continueBtnRef = useRef<HTMLDivElement>(null)

  const { chapterData } = useContext(CourseContext)
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const params = useParams()
  const [courseId, lessonId, chapterId] = params.IDs as string[]

  const { mutate: registerProgress } = useRegisterProgress()

  // Parse current page index and highest page
  const pageIndex: number = searchParams?.has('page')
    ? // @ts-ignore
      parseInt(searchParams?.get('page') - 1)
    : 0

  const currentPage = Number(searchParams.get('page'))

  const highestPage = Number(searchParams.get('highestPage'))

  const [isNext, setIsNext] = useState<boolean>(false)

  const handleNextPage = () => {
    if (pageIndex < chapterData?.content.length - 1) {
      const page = pageIndex + 1

      const updatedHighestPage = Math.max(highestPage, page + 1)

      buttonAudio?.play()

      router.replace(
        `${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}`
      )

      registerProgress({
        pageIndex: pageIndex,
        courseId,
        lessonId,
        chapterId
      },{
        onSuccess: ( data) => {
          if(data?.data?.certificate){
            router.replace(
              `${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}&certId=${data?.data?.certificate?.ID}`
            );
            return;
          }
          router.replace(
            `${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}`
          );
        }
      })

      if (page + 1 <= updatedHighestPage) {
        continueBtnRef.current && removeSpecificSpacings(continueBtnRef.current)
      }
    }
  }

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      const page = pageIndex - 1

      buttonAudio?.play()

      router.replace(
        `${pathname}?nav=hide&page=${page + 1}&highestPage=${highestPage}`
      )

      handleContinuePrev(continueBtnRef.current)
    }
  }

  useEffect(() => {
    if (!continueBtnRef.current) return
    const element = isSucceedingElNextBtn(continueBtnRef.current?.nextSibling)

    if (element) {
      setIsNext(true)
      element.style.display = 'none'
    } else {
      setIsNext(false)
    }

    // Always remove spacings if highest page is greater or equal to current page
    if (highestPage >= pageIndex + 1) {
      removeSpecificSpacings(continueBtnRef.current)
    }

    return () => {
      if (element) element.style.display = 'flex'
    }
  }, [pageIndex, highestPage])

  useEffect(() => {
    const applySpacings = () => {
      if (!continueBtnRef.current) return
      const parent = continueBtnRef.current?.parentElement
      const nextSibling = continueBtnRef.current?.nextSibling
      const prevSibling = findPrevElements(continueBtnRef.current)

      // Only apply spacings if the page is at its highest unvisited point
      if (highestPage - 1 < pageIndex + 1) {
        if (
          continueBtnRef?.current?.previousSibling &&
          nextSibling &&
          prevSibling
        ) {
          // @ts-ignore
          const parentHeight = parent.offsetHeight
          const prevElementsHeight =
            calculateMarginBetwnBtns(
              //@ts-ignore
              continueBtnRef.current.previousSibling
            ) + continueBtnRef.current.offsetHeight

          let margin = parentHeight - prevElementsHeight

          margin = margin < 0 ? 10 : margin
          const div3 = document.createElement('div')
          div3.classList.add('continue-btn-3')
          div3.classList.add('continue-btn')
          div3.style.marginBottom = `${margin * 0.2}px`
          const div2 = document.createElement('div')
          div2.classList.add('continue-btn-2')
          div2.classList.add('continue-btn')
          div2.style.marginBottom = `${margin * 0.8}px`
          const div1 = document.createElement('div')
          div1.classList.add('continue-btn-1')
          div1.classList.add('continue-btn')
          div1.style.marginBottom = `${margin * 0.2}px`

          parent?.insertBefore(div1, nextSibling)
          parent?.insertBefore(div2, nextSibling)
          parent?.insertBefore(div3, nextSibling)
        }
      } else {
        // Remove spacings if the page has been visited before
        removeSpecificSpacings(continueBtnRef.current)
      }
    }

    // Add a small delay to ensure DOM is fully rendered
    const timeoutId = setTimeout(applySpacings, 150)
    return () => clearTimeout(timeoutId)
  }, [pageIndex, highestPage])

  if (type === 'invalid')
    return <div>Something Went wrong in the ContinueBtn component.</div>

  function handleContinueNext(currentElement: any) {
    if (currentElement.classList.contains('continue-btn-3')) {
      buttonAudio?.play()

      removeSpecificSpacings(currentElement)

      return currentElement.scrollIntoView({
        behavior: 'smooth'
      })
    }
    return handleContinueNext(currentElement?.nextSibling)
  }

  function handleContinuePrev(currentElement: any) {
    if (currentElement == undefined) {
      return null
    }
    if (currentElement?.classList?.contains('continue-btn-2')) {
      buttonAudio?.play()

      removeSpecificSpacings(currentElement)

      return currentElement.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
        inline: 'nearest'
      })
    }
    return handleContinuePrev(currentElement?.previousSibling)
  }

  return (
    <div
      className={`${
        data?.alignment === 'left'
          ? 'mr-auto'
          : data?.alignment === 'right'
            ? 'ml-auto'
            : data?.alignment === 'center'
              ? 'mx-auto'
              : ''
      } course-continue-btn w-fit tracking-[-1.025em] flex gap-6 mx-5 mt-5`}
      ref={continueBtnRef}
    >
      {type === 'middle' && isNext && (
        <button
          onClick={handleContinuePrev}
          className={`tracking-[-0.01em] w-24 border border-black dark:border-[#f5f5f5] rounded-full `}
        >
          Back
        </button>
      )}

      <button
        onClick={() => {
          isNext ? handleNextPage() : handleContinueNext(continueBtnRef.current)
        }}
        className={cn(
          `flex items-center text-sm sm:text-xl gap-2 transition-all bg-black dark:bg-[#454545] px-7 py-2 rounded-full text-white duration-800 tracking-[-0.01em]`,
          {
            hidden: currentPage < highestPage && !isNext
          }
        )}
      >
        {isNext ? 'Next' : 'Continue'}
      </button>
    </div>
  )
}

function removeSpecificSpacings(currentElement: any) {
  if (!currentElement || !currentElement.parentElement) return

  const parent = currentElement.parentElement
  const classesToRemove = ['continue-btn-1', 'continue-btn-2', 'continue-btn-3']

  classesToRemove.forEach((className) => {
    const spacingElements = parent.querySelectorAll(`.${className}`)
    spacingElements.forEach((el: Element) => {
      if (
        el.nextSibling === currentElement ||
        el.previousSibling === currentElement
      ) {
        el.remove()
      }
    })
  })
}

function findPrevElements(currentElement: any) {
  if (
    currentElement?.previousSibling.tagName.toLowerCase() === 'br' ||
    currentElement.classList.contains('continue-btn')
  ) {
    return findPrevElements(currentElement?.previousSibling)
  }
  return currentElement.previousSibling
}

function calculateMarginBetwnBtns(currentNode: HTMLElement): number {
  let margin
  const isNodeContinueBtn = currentNode?.classList.contains(
    'course-continue-btn'
  )

  if (!currentNode) {
    return 0
  } else if (isNodeContinueBtn) {
    return currentNode.offsetHeight
  } else {
    const currElementHeight = currentNode.offsetHeight
    const prevElementHeight = calculateMarginBetwnBtns(
      // @ts-ignore
      currentNode.previousSibling
    )

    return currElementHeight + prevElementHeight
  }
}
