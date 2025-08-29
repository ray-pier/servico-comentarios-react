import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App({ productId }) {
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({ author: "", rating: 5, comment: "" });

  useEffect(() => {
    axios.get(`/api/comments?productId=${productId}`).then(res => setComments(res.data));
  }, [productId]);

  async function submitComment(e) {
    e.preventDefault();
    await axios.post("/api/comments", { ...form, productId, verified: false });
    const res = await axios.get(`/api/comments?productId=${productId}`);
    setComments(res.data);
    setForm({ author: "", rating: 5, comment: "" });
  }

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 600, margin: "0 auto" }}>
      <h2>Comentários ({productId})</h2>
      <ul>
        {comments.map(c => (
          <li key={c.id}>
            <b>{c.author}</b> ⭐{c.rating} - {c.comment}
          </li>
        ))}
      </ul>
      <form onSubmit={submitComment} style={{ marginTop: 20 }}>
        <input
          value={form.author}
          onChange={e => setForm({ ...form, author: e.target.value })}
          placeholder="Seu nome"
          required
        />
        <br />
        <input
          type="number"
          value={form.rating}
          min="1"
          max="5"
          onChange={e => setForm({ ...form, rating: Number(e.target.value) })}
        />
        <br />
        <textarea
          value={form.comment}
          onChange={e => setForm({ ...form, comment: e.target.value })}
          placeholder="Escreva seu comentário"
          required
        />
        <br />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
