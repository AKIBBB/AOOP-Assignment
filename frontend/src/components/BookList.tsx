import { useState } from "react";
import type { Book } from "../types/Book";

type Props = {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
  onPatchPrice: (id: number, price: number) => void;
};

export default function BookList({ books, onEdit, onDelete, onPatchPrice }: Props) {
  const [patchPrice, setPatchPrice] = useState<Record<number, number>>({});

  if (books.length === 0) {
    return <p style={{ color: "#666" }}>No books found. Create one above.</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left" }}>
            <th style={{ borderBottom: "1px solid #ddd", padding: 8 }}>ID</th>
            <th style={{ borderBottom: "1px solid #ddd", padding: 8 }}>Title</th>
            <th style={{ borderBottom: "1px solid #ddd", padding: 8 }}>Author</th>
            <th style={{ borderBottom: "1px solid #ddd", padding: 8 }}>Year</th>
            <th style={{ borderBottom: "1px solid #ddd", padding: 8 }}>Price</th>
            <th style={{ borderBottom: "1px solid #ddd", padding: 8 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td style={{ borderBottom: "1px solid #eee", padding: 8 }}>{b.id}</td>
              <td style={{ borderBottom: "1px solid #eee", padding: 8 }}>{b.title}</td>
              <td style={{ borderBottom: "1px solid #eee", padding: 8 }}>{b.author}</td>
              <td style={{ borderBottom: "1px solid #eee", padding: 8 }}>{b.year}</td>
              <td style={{ borderBottom: "1px solid #eee", padding: 8 }}>{b.price.toFixed(2)}</td>
              <td style={{ borderBottom: "1px solid #eee", padding: 8 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button onClick={() => onEdit(b)}>Edit</button>
                  <button onClick={() => onDelete(b.id)} style={{ color: "crimson" }}>
                    Delete
                  </button>

                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      type="number"
                      step={0.01}
                      placeholder="New price"
                      value={patchPrice[b.id] ?? ""}
                      onChange={(e) =>
                        setPatchPrice((prev) => ({
                          ...prev,
                          [b.id]: Number(e.target.value)
                        }))
                      }
                      style={{ width: 110, padding: 6, borderRadius: 8, border: "1px solid #ccc" }}
                    />
                    <button
                      onClick={() => {
                        const p = patchPrice[b.id];
                        if (!p || p <= 0) return;
                        onPatchPrice(b.id, p);
                      }}
                    >
                      Update Price
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
