import { useEffect, useMemo, useState } from "react";
import type { Book } from "../types/Book";
import { createBook, deleteBook, getBooks, updateBookPatch, updateBookPut } from "../api/bookApi";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

export default function BookPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editing, setEditing] = useState<Book | null>(null);

  const sortedBooks = useMemo(() => {
    return [...books].sort((a, b) => b.id - a.id);
  }, [books]);

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (e: any) {
      setError(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function onCreate(payload: { title: string; author: string; year: number; price: number }) {
    setError(null);
    try {
      const created = await createBook(payload);
      setBooks((prev) => [created, ...prev]);
    } catch (e: any) {
      setError(e.message || "Create failed");
    }
  }

  async function onPutUpdate(id: number, payload: { title: string; author: string; year: number; price: number }) {
    setError(null);
    try {
      const updated = await updateBookPut(id, payload);
      setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
      setEditing(null);
    } catch (e: any) {
      setError(e.message || "Update failed");
    }
  }

  async function onPatchPrice(id: number, price: number) {
    setError(null);
    try {
      const updated = await updateBookPatch(id, { price });
      setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (e: any) {
      setError(e.message || "Patch failed");
    }
  }

  async function onDelete(id: number) {
    setError(null);
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
      if (editing?.id === id) setEditing(null);
    } catch (e: any) {
      setError(e.message || "Delete failed");
    }
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
      {error && (
        <div style={{ background: "#ffe5e5", border: "1px solid #ffb3b3", padding: 12, borderRadius: 10 }}>
          <b>Error:</b> <span style={{ whiteSpace: "pre-wrap" }}>{error}</span>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14 }}>
          <h2 style={{ marginTop: 0 }}>Create Book</h2>
          <BookForm
            mode="create"
            onSubmit={onCreate}
          />
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14 }}>
          <h2 style={{ marginTop: 0 }}>Edit Book (PUT)</h2>
          {editing ? (
            <>
              <BookForm
                mode="edit"
                initial={editing}
                onSubmit={(payload) => onPutUpdate(editing.id, payload)}
              />
              <button onClick={() => setEditing(null)} style={{ marginTop: 10 }}>
                Cancel edit
              </button>
            </>
          ) : (
            <p style={{ color: "#666" }}>Select a book from the list to edit.</p>
          )}
        </div>
      </div>

      <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ marginTop: 0 }}>All Books</h2>
          <button onClick={refresh} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        <BookList
          books={sortedBooks}
          onEdit={(b) => setEditing(b)}
          onDelete={onDelete}
          onPatchPrice={onPatchPrice}
        />
      </div>
    </div>
  );
}
