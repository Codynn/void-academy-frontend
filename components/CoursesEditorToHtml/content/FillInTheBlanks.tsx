import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRemoveNextAndPrevBtns } from "../utils";
// import "./MCQs.css";

export function FillInTheBlanks({
  id,
  data,
  setAnsState,
  setAnswerData,
  ansOptionsRef,
}: {
  id: number;
  data: any;
  setAnsState: Dispatch<SetStateAction<AnsState>>;
  setAnswerData: Dispatch<SetStateAction<AnswerDataType>>;
  ansOptionsRef: MutableRefObject<HTMLDivElement[] | null[]>;
}) {
  const [selectedAns, setSelectedAns] = useState<string>();
  if (data?.answer)
    data = {
      question: data.question,
      placeholder: data.placeholder,
      options: data.options,
      correctAns: data.answer,
      selectedAns: selectedAns,
    };

  const [selectedAnsIndex, setSelectedAnsIndex] = useState<number>();

  // const finalPgRef = useRef<HTMLDivElement>(null);
  const correctAnsRefs = useRef<HTMLDivElement[] | null[]>([null]);

  useEffect(() => {
    setAnsState("unselected");

    return () => {
      setAnsState("next");
    };
  }, [setAnsState]);

  useEffect(() => {
    setAnswerData({
      ...data,
      selectedAns: selectedAns,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAns]);
  const question: string = data?.question;

  const modifiedQues = question.replace(data.placeholder, "_______");

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div
      // ref={finalPgRef}
      className="w-full flex flex-col justify-between h-auto align-items items-center"
    >
      {/* mcq question */}
      <h1 className="text-2xl font-medium text-black dark:text-[#f5f5f5] flex justify-center">
        {modifiedQues}
      </h1>

      {/* options */}
      {data?.options?.map((opt: string, i: number) => (
        <button
          key={i}
          className={`${
            selectedAns === opt && "border-opacity-50 border-black dark:border-[#f5f5f5] border"
          } w-full max-w-[900px] transition-colors duration-500 rounded-xl font-medium h-20 flex justify-center items-center text-black dark:text-[#f5f5f5] text-opacity-80 text-xl bg-[#7D7D7D] bg-opacity-10 overflow-hidden mt-4 relative`}
          onClick={() => {
            setAnsState("selected");
            setSelectedAns(opt);
            setSelectedAnsIndex(i);
          }}
        >
          {opt}
          {opt === data.correctAns ? (
            <div
              ref={(correctAnsRef) => {
                ansOptionsRef?.current
                  ? (ansOptionsRef.current[i] = correctAnsRef)
                  : "";
              }}
              className="opacity-0 transition-opacity duration-500 absolute w-full h-full rounded-xl bg-[#47d247] font-medium text-xl text-white flex justify-center items-center"
            >
              Correct Answer
            </div>
          ) : (
            <div
              ref={(correctAnsRef) => {
                ansOptionsRef?.current
                  ? (ansOptionsRef.current[i] = correctAnsRef)
                  : "";
              }}
              className="opacity-0 transition-opacity duration-500 absolute w-full h-full rounded-xl bg-[#cd3232] font-medium text-xl text-white flex justify-center items-center"
            >
              Incorrect Answer
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
// const use;
