import { useEffect, useState } from "react";

const URL = "http://127.0.0.1:3000/sales";

export default function Shop() {
  const [book, setBook] = useState(null);
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [count, setCount] = useState("");

  // Ask the server for the money when the page opens.
  useEffect(function () {
    fetch(URL)
      .then(function (res) { return res.json(); })
      .then(function (data) { setBook(data); });
  }, []);

  function add() {
    const text = count.trim();
    // A whole number goes as a number. Anything else goes as text, so the server refuses it.
    const tins = /^[0-9]+$/.test(text) ? Number(text) : text;
    fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, tins: tins })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.error) {
          setNote(data.error);
          return;
        }
        setNote("");
        setBook(data);
        setName("");
        setCount("");
      });
  }

  if (book === null) {
    return <p>Loading</p>;
  }

  return (
    <main style={{ fontFamily: "Segoe UI, sans-serif", fontSize: 24 }}>
      <h1>Milk shop</h1>
      <ul>
        {book.rows.map(function (row) {
          return <li key={row._id}>{row.name} {row.money}</li>;
        })}
      </ul>
      <p style={{ fontSize: 32, color: "navy" }}>Money {book.sum}</p>
      <p>{note}</p>
      <p>
        <input placeholder="Name" value={name} onChange={function (e) { setName(e.target.value); }} />
        <input placeholder="Tins" value={count} onChange={function (e) { setCount(e.target.value); }} />
        <button onClick={add}>Add</button>
      </p>
    </main>
  );
}
