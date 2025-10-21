import React, { useState, useEffect } from "react";

const API = "http://127.0.0.1:8000/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (token) fetchMovies();
  }, [token]);

  async function fetchMovies() {
    const res = await fetch(`${API}/movies/`, {
      headers: { Authorization: `Token ${token}` },
    });
    const data = await res.json();
    setMovies(data);
  }

  async function signup(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const res = await fetch(`${API}/auth/signup/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.get("username"),
        password: form.get("password"),
      }),
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      setToken(data.token);
      setUsername(data.username);
    } else alert(JSON.stringify(data));
  }

  async function login(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const res = await fetch(`${API}/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.get("username"),
        password: form.get("password"),
      }),
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      setToken(data.token);
      setUsername(data.username);
    } else alert(JSON.stringify(data));
  }

  async function upload(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const body = new FormData();
    body.append("title", form.get("title"));
    body.append("release_date", form.get("release_date"));
    body.append("description", form.get("description"));
    body.append("producer", form.get("producer"));
    body.append("stars", form.get("stars"));
    body.append("trailer", form.get("trailer"));

    const res = await fetch(`${API}/movies/`, {
      method: "POST",
      headers: { Authorization: `Token ${token}` },
      body,
    });
    if (res.ok) {
      fetchMovies();
      e.target.reset();
    } else {
      alert("Upload failed");
    }
  }

  async function toggleFav(id) {
    const res = await fetch(`${API}/movies/${id}/toggle_favorite/`, {
      method: "POST",
      headers: { Authorization: `Token ${token}` },
    });
    if (res.ok) fetchMovies();
  }

  if (!token)
    return (
      <div style={{ padding: 20 }}>
        <h2>Signup</h2>
        <form onSubmit={signup}>
          <input name="username" placeholder="username" />
          <input name="password" placeholder="password" type="password" />
          <button>Signup</button>
        </form>

        <h2>Login</h2>
        <form onSubmit={login}>
          <input name="username" placeholder="username" />
          <input name="password" placeholder="password" type="password" />
          <button>Login</button>
        </form>
      </div>
    );

  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome, {username}</h1>
      <button
        onClick={() => {
          localStorage.clear();
          setToken(null);
          setUsername(null);
        }}
      >
        Logout
      </button>

      <h2>Upload Movie Trailer</h2>
      <form onSubmit={upload} encType="multipart/form-data">
        <input name="title" placeholder="Title" />
        <input name="release_date" type="date" />
        <input name="producer" placeholder="Producer" />
        <input name="stars" placeholder="Actor1, Actor2" />
        <textarea name="description" placeholder="Description" />
        <input name="trailer" type="file" accept="video/*" />
        <button>Upload</button>
      </form>

      <h2>Movies</h2>
      <ul>
        {movies.map((m) => (
          <li key={m.id} style={{ marginBottom: 15 }}>
            <strong>{m.title}</strong> ({m.release_date})
            <div>{m.description}</div>
            <div>Producer: {m.producer}</div>
            <div>Stars: {m.stars}</div>
            {m.trailer && (
              <div>
                <a
                  href={`http://127.0.0.1:8000${m.trailer}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch trailer
                </a>
              </div>
            )}
            <div>
              <button onClick={() => toggleFav(m.id)}>
                {m.is_favorite ? "Unfavorite" : "Favorite"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
