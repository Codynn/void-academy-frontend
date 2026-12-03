import BASE_API_URL from "@/services/axiosInstance";
import { Dispatch, SetStateAction, useEffect } from "react";

export const useGetQuestions = ({
  setQuestionsRes,
  page,
  searchQuestions,
  setPaginationLoading,
}: {
  setQuestionsRes: Dispatch<SetStateAction<QuestionsRes | null>>;
  page: number;
  searchQuestions: SearchParams;
  setPaginationLoading: Dispatch<SetStateAction<boolean>>;
}) => {
  useEffect(() => {
    setPaginationLoading(true);
    fetch(
      `${BASE_API_URL}/question?page=${page}&limit=7&search=${searchQuestions.search}&category=${searchQuestions.category}&difficulty=${searchQuestions.difficulty}`
    )
      .then((res) => res.json())
      .then((data) => setQuestionsRes(data))
      .catch((err) => console.error(err))
      .finally(() => setPaginationLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, searchQuestions]);
};

export const useGetAllCategory = ({
  setCategories,
}: {
  setCategories: Dispatch<SetStateAction<Category[] | undefined>>;
}) => {
  useEffect(() => {
    fetch(`${BASE_API_URL}/category`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories);
      });
  }, [setCategories]);
};
