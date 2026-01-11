import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import { renderStars, getBookEmoji } from "../utils";
import styles from "./BookDetail.module.css";
import { useBookContext } from "../context/BookContext";
import type { Book, BookProps } from "../types";

const BookDetail = ({ id }: { id: string }) => {
  const navigate = useNavigate();
  const { dispatch } = useBookContext() as BookProps;
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      const resp = await fetch(`http://localhost:3000/books/${id}`);
      if (resp.ok) {
        const data = await resp.json();
        setBook(data);
      }
    };

    fetchBook();
  }, [id]);

  if (!book) return <Loading />;

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };
  const handleDelete = async () => {
    const confirmed = window.confirm("Really Delete this Book?");
    if (!confirmed) return;

    try {
      const resp = await fetch(`http://localhost:3000/books/${id}`, {
        method: "DELETE",
      });
      if (!resp.ok) throw new Error("Failed to delete book");
      dispatch({ type: "DELETE_BOOK", payload: Number(id) });
    } catch (err) {
      const fetchError =
        err instanceof Error ? err : new Error("Unknown Error");
      console.log(fetchError.message);
    }
  };
  return (
    <>
      <section className={styles.detail}>
        <div>
          <h2>{book.title}</h2>
          <p>
            <strong>Author:</strong> {book.author}
          </p>
          <p>
            <strong>Genre:</strong> {book.genre}
          </p>
          <p>
            <strong>Published Date:</strong> {book.publishedDate.toString()}
          </p>
          <p>
            <strong>Rating:</strong>
            <span className={styles.rating}>{renderStars(book.rating)}</span>
          </p>
          <p>
            <strong>Available: </strong>
            {book.available ? "YES" : "NO"}
          </p>
        </div>
        <div>{getBookEmoji(book.id)}</div>
      </section>
      <section className={styles.buttons}>
        <button onClick={handleEdit} className={styles.editButton}>
          Edit Book
        </button>
        <button onClick={handleDelete} className={styles.deleteButton}>
          Delete Book
        </button>
      </section>
    </>
  );
};

export default BookDetail;
