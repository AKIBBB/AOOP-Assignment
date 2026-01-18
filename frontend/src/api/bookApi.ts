import type { Book, BookCreateRequest, BookPatchRequest } from "../types/Book";

const BASE = "/api/books";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `Request failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getBooks(): Promise<Book[]> {
  const res = await fetch(BASE);
  return handle<Book[]>(res);
}

export async function createBook(payload: BookCreateRequest): Promise<Book> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return handle<Book>(res);
}

export async function updateBookPut(id: number, payload: BookCreateRequest): Promise<Book> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return handle<Book>(res);
}

export async function updateBookPatch(id: number, payload: BookPatchRequest): Promise<Book> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return handle<Book>(res);
}

export async function deleteBook(id: number): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) {
    const txt = await res.text();
    throw new Error(txt || `Delete failed with status ${res.status}`);
  }
}
