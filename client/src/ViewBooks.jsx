import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(
        "http://localhost/test-ably/laravel/public/api/books",
      );
      setBooks(res.data.data || res.data); // works for both response styles
    } catch (error) {
      console.error(error);
      alert("Failed to load books ❌");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #eef2ff, #fdf2f8)",
      padding: "40px 20px",
    },
    container: {
      maxWidth: "900px",
      margin: "0 auto",
      background: "#fff",
      borderRadius: "14px",
      padding: "30px",
      boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
    },
    title: {
      fontSize: "24px",
      fontWeight: "700",
      marginBottom: "20px",
      textAlign: "center",
      color: "#111827",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      textAlign: "left",
      padding: "12px",
      backgroundColor: "#f3f4f6",
      color: "#374151",
      fontSize: "14px",
    },
    td: {
      padding: "12px",
      borderBottom: "1px solid #e5e7eb",
      fontSize: "14px",
      color: "#374151",
    },
    empty: {
      textAlign: "center",
      padding: "20px",
      color: "#6b7280",
    },
    price: {
      fontWeight: "600",
      color: "#4f46e5",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>📚 Book List</h2>

        {loading ? (
          <p style={styles.empty}>Loading books...</p>
        ) : books.length === 0 ? (
          <p style={styles.empty}>No books found</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Book Name</th>
                <th style={styles.th}>Author</th>
                <th style={styles.th}>Price (LKR)</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, index) => (
                <tr key={book.id}>
                  <td style={styles.td}>{index + 1}</td>
                  <td style={styles.td}>{book.book_name}</td>
                  <td style={styles.td}>{book.author}</td>
                  <td style={{ ...styles.td, ...styles.price }}>
                    {Number(book.price).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ViewBooks;
