import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import type {
  Book,
  BookProps,
  BookState,
  ChildrenProps,
  SearchParams,
} from "../types";
import { bookReducer } from "./BookReducer";
import { useFetch } from "../hooks/useFetch";

const BookContext = createContext<BookProps | null>(null);
const initBookState: BookState = { books: [] };
const initSearchParams: SearchParams = { genre: "", search: "" };

export const BookProvider = ({ children }: ChildrenProps) => {
  const [state, dispatch] = useReducer(bookReducer, initBookState);
  const [filterParams, setFilterParams] = useState(initSearchParams);
  const queryString = new URLSearchParams(
    Object.entries(filterParams)
  ).toString();
  const { data, loading, error } = useFetch(`/books?${queryString}`);

  useEffect(() => {
    if (data) {
      dispatch({ type: "SET_BOOKS", payload: data as Book[] });
    }
  }, [data]);

  const setGenre = (genre: string) => {
    setFilterParams((prev) => ({ ...prev, genre }));
  };

  const setSearch = (search: string) => {
    setFilterParams((prev) => ({ ...prev, search }));
  };

  return (
    <BookContext.Provider
      value={{
        books: state.books,
        dispatch,
        loading,
        error,
        setGenre,
        setSearch,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBookContext = () => useContext(BookContext);
