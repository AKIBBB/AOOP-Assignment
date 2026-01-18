import BookPage from "./pages/BookPage";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 6 }}>📚 Book CRUD</h1>
      <p style={{ marginTop: 0, color: "#555" }}>
        WelLcome to Admin
      </p>
      <BookPage />
    </div>
  );
}
