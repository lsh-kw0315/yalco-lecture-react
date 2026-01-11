import { useRef, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { genres } from "../utils";
import styles from "./BookForm.module.css";
import type { Book } from "../types";

interface BookFormProps {
  initialData?: Book;
  onSubmit: (newBook: Book) => Promise<void>;
}

const BookForm = ({ initialData = {} as Book, onSubmit }: BookFormProps) => {
  const navigate = useNavigate();

  const titleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const genreRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const ratingRef = useRef<HTMLInputElement>(null);
  const availableRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const bookData: Book = {
      id: initialData.id || -1,
      title: titleRef.current!.value,
      author: authorRef.current!.value,
      genre: genreRef.current!.value,
      publishedDate: new Date(dateRef.current!.value),
      rating: parseInt(ratingRef.current!.value, 10),
      available: availableRef.current!.checked,
    };

    onSubmit(bookData);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        defaultValue={initialData.title || ""}
        placeholder="Title"
        required
      />
      <input
        ref={authorRef}
        defaultValue={initialData.author || ""}
        placeholder="Author"
        required
      />
      <select ref={genreRef} defaultValue={initialData.genre || ""} required>
        <option value="" disabled>
          Select Genre
        </option>
        {genres.map((genre, index) => (
          <option key={index} value={genre}>
            {genre}
          </option>
        ))}
      </select>
      <input
        ref={dateRef}
        defaultValue={initialData.publishedDate?.toString() || ""}
        placeholder="Published Date"
        required
        type="date"
      />
      <input
        ref={ratingRef}
        defaultValue={initialData.rating || 1}
        placeholder="Rating (1-5)"
      />
      <label>
        <input
          ref={availableRef}
          type="checkbox"
          defaultChecked={initialData.available || false}
        />
        Available
      </label>
      <div className={styles.button}>
        <button type="submit">
          {initialData.id ? "Update Book" : "Add Book"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className={styles.cancelButton}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default BookForm;
