import type React from "react";

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  publishedDate: Date;
  available: boolean;
  rating: number;
}

export type BookAction =
  | {
      type: "SET_BOOKS";
      payload: Book[];
    }
  | {
      type: "ADD_BOOK";
      payload: Book;
    }
  | {
      type: "UPDATE_BOOK";
      payload: Partial<Book> & { id: number };
    }
  | {
      type: "DELETE_BOOK";
      payload: number;
    };

export interface BookState {
  books: Book[];
}

export interface SearchParams {
  genre: string;
  search: string;
}

export interface ResponseError {
  error: string;
}

export interface BookProps {
  books: Book[];
  dispatch: React.Dispatch<BookAction>;
  loading: boolean;
  error: string;
  setGenre: (genre: string) => void;
  setSearch: (search: string) => void;
}

export interface ChildrenProps {
  children: React.ReactNode;
}
