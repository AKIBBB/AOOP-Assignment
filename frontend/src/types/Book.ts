export type Book = {
  id: number;
  title: string;
  author: string;
  year: number;
  price: number;
  createdAt?: string;
};

export type BookCreateRequest = {
  title: string;
  author: string;
  year: number;
  price: number;
};

export type BookPatchRequest = Partial<BookCreateRequest>;
