import { useNavigate, useParams } from "react-router-dom";
import type { Book, BookProps } from "../types";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import BookForm from "../components/BookForm";
import { useBookContext } from "../context/BookContext";

const EditBook = () => {
  const { dispatch } = useBookContext() as BookProps;
  const { id } = useParams();
  const navigate = useNavigate();
  const [bookData, setBookData] = useState<Book>();

  useEffect(() => {
    const fetchBook = async () => {
      const resp = await fetch(`http://localhost:3000/books/${id}`);
      if (resp.ok) {
        const data = await resp.json();
        setBookData(data);
      }
    };

    fetchBook();
  }, [id]);

  const handleUpdateBook = async (updateBook: Book) => {
    try {
      const resp = await fetch(`http://localhost:3000/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateBook),
      });

      if (!resp.ok) throw new Error("Failed to update book");

      const data = await resp.json();
      dispatch({ type: "UPDATE_BOOK", payload: data });
      navigate("/");
    } catch (err) {
      const fetchErr = err instanceof Error ? err : new Error("Unknown Error");
      console.error(fetchErr.message);
    }
  };
  if (!bookData) return <Loading />;

  return (
    <div>
      <h1>Edit Book</h1>
      <BookForm initialData={bookData} onSubmit={handleUpdateBook} />
    </div>
  );
};

export default EditBook;
