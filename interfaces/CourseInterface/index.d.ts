interface ChapterData {
  chapterTitle: string
  content: any
  isFree: boolean
  isLocked: boolean
  lessonId: string
}

// interface AnsState {
//   currentState: "next" | "unselected" | "selected";
//   isChecked: boolean;
// };
interface AnswerDataType {
  question: string
  options: string[]
  placeholder?: string
  correctAns: string
  selectedAns: string | undefined
  displayFullSection?: boolean
  cueType?: string
  cueInfo?: string
}
type AnsState = 'next' | 'unselected' | 'selected'

interface CourseI {
  _id: string
  courseName: string
  courseId: string
  userId: string
  enrolled_Date: string
  completed_date: string
  isCompleted: boolean
  progress: number
  category: CourseCategory
  lessonProgress: LessonData[]
  chapterProgress: ChapterData[]
}

interface LessonData {
  lessonTitle: string
  courseId: string
  isLocked: boolean
  index: number
  id: number
  chapters: Chapter[]
}
interface Chapter {
  chapterTitle: string
  chapterId: string
}

interface CourseCategory {
  name: string
  _id: string
}
