import React, { useState } from "react";
import axios from "axios";

const AddBook = () => {
  const [formData, setFormData] = useState({
    book_name: "",
    author: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost/test-ably/laravel/public/api/books",
        formData,
      );
      alert("📘 Book added successfully!");

      setFormData({
        book_name: "",
        author: "",
        price: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to add book");
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #eef2ff, #fdf2f8)",
      padding: "20px",
    },
    card: {
      width: "100%",
      maxWidth: "420px",
      background: "#fff",
      padding: "32px",
      borderRadius: "14px",
      boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
    },
    title: {
      textAlign: "center",
      fontSize: "24px",
      fontWeight: "700",
      marginBottom: "6px",
      color: "#111827",
    },
    subtitle: {
      textAlign: "center",
      fontSize: "14px",
      color: "#6b7280",
      marginBottom: "28px",
    },
    field: {
      marginBottom: "18px",
    },
    label: {
      display: "block",
      fontSize: "14px",
      fontWeight: "500",
      marginBottom: "6px",
      color: "#374151",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      fontSize: "14px",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
      outline: "none",
      transition: "all 0.2s ease",
    },
    button: {
      width: "100%",
      padding: "14px",
      marginTop: "10px",
      fontSize: "15px",
      fontWeight: "600",
      color: "#fff",
      background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      boxShadow: "0 8px 20px rgba(99,102,241,0.4)",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Book</h2>
        <p style={styles.subtitle}>Enter book details below</p>

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Book Name</label>
            <input
              type="text"
              name="book_name"
              value={formData.book_name}
              onChange={handleChange}
              placeholder="Eg: Clean Code"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Author</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Eg: Robert C. Martin"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Price (LKR)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              step="0.01"
              placeholder="2500.00"
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>
            ➕ Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
