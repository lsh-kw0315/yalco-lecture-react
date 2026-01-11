import { useNavigate } from "react-router-dom";
import { useBookContext } from "../context/BookContext";
import BookForm from "../components/BookForm";
import type { Book, BookProps } from "../types";

const AddBook = () => {
  const navigate = useNavigate();
  const { dispatch } = useBookContext() as BookProps;

  const handleAddBook = async (newBook: Book) => {
    try {
      const resp = await fetch("http://localhost:3000/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBook),
      });

      if (!resp.ok) throw new Error("Failed to add book");

      const data = await resp.json();
      dispatch({ type: "ADD_BOOK", payload: data });
      navigate("/");
    } catch (err) {
      const fetchError =
        err instanceof Error ? err : new Error("Unknown Error");
      console.error(fetchError.message);
    }
  };
  return (
    <div>
      <h1>Add New Book</h1>
      <BookForm onSubmit={handleAddBook} />
    </div>
  );
};

export default AddBook;
