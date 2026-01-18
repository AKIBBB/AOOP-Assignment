import { useEffect, useState } from "react";
import type { Book } from "../types/Book";

type Props = {
  mode: "create" | "edit";
  initial?: Book | null;
  onSubmit: (payload: { title: string; author: string; year: number; price: number }) => void;
};

export default function BookForm({ mode, initial, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<number>(2024);
  const [price, setPrice] = useState<number>(10);

  useEffect(() => {
    if (mode === "edit" && initial) {
      setTitle(initial.title);
      setAuthor(initial.author);
      setYear(initial.year);
      setPrice(initial.price);
    }
  }, [mode, initial]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ title: title.trim(), author: author.trim(), year: Number(year), price: Number(price) });
    if (mode === "create") {
      setTitle("");
      setAuthor("");
      setYear(2024);
      setPrice(10);
    }
  }

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }}
        />
      </label>

      <label>
        Author
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }}
        />
      </label>

      <label>
        Year
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          min={1000}
          max={3000}
          required
          style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }}
        />
      </label>

      <label>
        Price
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          min={0.01}
          step={0.01}
          required
          style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }}
        />
      </label>

      <button type="submit" style={{ padding: 10, borderRadius: 10, border: "1px solid #222", cursor: "pointer" }}>
        {mode === "create" ? "Create" : "Update (PUT)"}
      </button>
    </form>
  );
}
