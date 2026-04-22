import { useState, useEffect, useCallback } from "react";

const API = "http://127.0.0.1:8000/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0f0e0c;
    --paper: #f5f0e8;
    --cream: #ede8dc;
    --accent: #c0392b;
    --accent2: #2c6e49;
    --muted: #7a7060;
    --border: #ccc5b0;
    --card: #faf7f2;
  }

  body {
    font-family: 'DM Mono', monospace;
    background: var(--paper);
    color: var(--ink);
    min-height: 100vh;
  }

  .app { max-width: 1100px; margin: 0 auto; padding: 0 24px 80px; }

  /* HEADER */
  .header {
    border-bottom: 3px solid var(--ink);
    padding: 32px 0 20px;
    margin-bottom: 40px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }
  .header-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 900;
    line-height: 1;
    letter-spacing: -1px;
  }
  .header-title span { color: var(--accent); }
  .header-sub {
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: 6px;
  }

  /* NAV TABS */
  .tabs {
    display: flex;
    gap: 0;
    border: 2px solid var(--ink);
    width: fit-content;
    border-radius: 2px;
    overflow: hidden;
  }
  .tab {
    padding: 10px 22px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--muted);
    border-right: 2px solid var(--ink);
    transition: all 0.15s;
  }
  .tab:last-child { border-right: none; }
  .tab:hover { background: var(--cream); color: var(--ink); }
  .tab.active { background: var(--ink); color: var(--paper); }

  /* TOOLBAR */
  .toolbar {
    display: flex;
    gap: 12px;
    margin-bottom: 28px;
    flex-wrap: wrap;
    align-items: center;
  }
  .search-input {
    flex: 1;
    min-width: 200px;
    padding: 10px 14px;
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    border: 2px solid var(--border);
    background: var(--card);
    color: var(--ink);
    border-radius: 2px;
    outline: none;
    transition: border-color 0.15s;
  }
  .search-input:focus { border-color: var(--ink); }
  .search-input::placeholder { color: var(--muted); }

  .btn {
    padding: 10px 20px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    letter-spacing: 1px;
    text-transform: uppercase;
    border: 2px solid var(--ink);
    cursor: pointer;
    border-radius: 2px;
    transition: all 0.15s;
    white-space: nowrap;
  }
  .btn-primary { background: var(--ink); color: var(--paper); }
  .btn-primary:hover { background: var(--accent); border-color: var(--accent); }
  .btn-ghost { background: transparent; color: var(--ink); }
  .btn-ghost:hover { background: var(--cream); }
  .btn-danger { background: transparent; color: var(--accent); border-color: var(--accent); }
  .btn-danger:hover { background: var(--accent); color: white; }
  .btn-sm { padding: 6px 12px; font-size: 11px; }
  .btn-success { background: var(--accent2); color: white; border-color: var(--accent2); }
  .btn-success:hover { opacity: 0.85; }

  /* TABLE */
  .table-wrap { overflow-x: auto; border: 2px solid var(--ink); border-radius: 2px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead { background: var(--ink); color: var(--paper); }
  th {
    padding: 12px 16px;
    text-align: left;
    font-weight: 500;
    letter-spacing: 1.5px;
    font-size: 11px;
    text-transform: uppercase;
  }
  td { padding: 13px 16px; border-bottom: 1px solid var(--border); vertical-align: middle; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--cream); }
  .td-actions { display: flex; gap: 8px; }

  /* BOOK TITLE CELL */
  .book-title { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 15px; }
  .book-year { color: var(--muted); font-size: 11px; margin-top: 2px; }
  .badge {
    display: inline-block;
    padding: 3px 8px;
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    border: 1px solid var(--border);
    border-radius: 2px;
    color: var(--muted);
    background: var(--cream);
  }

  /* MODAL */
  .overlay {
    position: fixed; inset: 0;
    background: rgba(15,14,12,0.6);
    display: flex; align-items: center; justify-content: center;
    z-index: 100; padding: 20px;
    animation: fadeIn 0.15s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: var(--paper);
    border: 3px solid var(--ink);
    border-radius: 2px;
    width: 100%; max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    animation: slideUp 0.2s ease;
  }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-header {
    padding: 24px 28px 16px;
    border-bottom: 2px solid var(--ink);
    display: flex; justify-content: space-between; align-items: center;
  }
  .modal-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; }
  .modal-close {
    background: none; border: none; font-size: 22px; cursor: pointer;
    color: var(--muted); line-height: 1; padding: 4px;
  }
  .modal-close:hover { color: var(--accent); }
  .modal-body { padding: 24px 28px; }
  .modal-footer { padding: 16px 28px 24px; display: flex; gap: 10px; justify-content: flex-end; }

  /* FORM */
  .field { margin-bottom: 18px; }
  label { display: block; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
  .input {
    width: 100%;
    padding: 10px 14px;
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    border: 2px solid var(--border);
    background: var(--card);
    color: var(--ink);
    border-radius: 2px;
    outline: none;
    transition: border-color 0.15s;
  }
  .input:focus { border-color: var(--ink); }
  select.input { cursor: pointer; }
  .error-msg { color: var(--accent); font-size: 11px; margin-top: 4px; }

  /* AUTHOR CARDS */
  .author-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
  .author-card {
    border: 2px solid var(--border);
    border-radius: 2px;
    background: var(--card);
    padding: 22px;
    transition: border-color 0.15s, transform 0.15s;
    position: relative;
  }
  .author-card:hover { border-color: var(--ink); transform: translateY(-2px); }
  .author-name { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; margin-bottom: 4px; }
  .author-meta { font-size: 11px; color: var(--muted); margin-bottom: 10px; letter-spacing: 0.5px; }
  .author-bio { font-size: 12px; color: var(--muted); line-height: 1.6; margin-bottom: 14px; border-top: 1px solid var(--border); padding-top: 12px; }
  .author-books-count {
    font-size: 11px; letter-spacing: 1px; text-transform: uppercase;
    color: var(--accent2); font-weight: 500;
  }
  .author-actions { display: flex; gap: 8px; margin-top: 14px; }

  /* EMPTY / LOADING */
  .empty { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-icon { font-size: 40px; margin-bottom: 12px; }
  .empty-text { font-family: 'Playfair Display', serif; font-size: 18px; margin-bottom: 6px; color: var(--ink); }
  .empty-sub { font-size: 12px; }
  .loading { text-align: center; padding: 60px; color: var(--muted); font-size: 13px; letter-spacing: 2px; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 28px; right: 28px;
    background: var(--ink); color: var(--paper);
    padding: 14px 20px; border-radius: 2px;
    font-size: 13px; z-index: 200;
    animation: slideIn 0.2s ease;
    max-width: 320px;
  }
  .toast.success { border-left: 4px solid var(--accent2); }
  .toast.error { border-left: 4px solid var(--accent); }
  @keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

  /* CONFIRM */
  .confirm-text { font-size: 14px; line-height: 1.6; margin-bottom: 6px; }
  .confirm-sub { font-size: 12px; color: var(--muted); }

  @media (max-width: 600px) {
    .header { flex-direction: column; align-items: flex-start; }
    .tabs { width: 100%; }
    .tab { flex: 1; text-align: center; }
  }
`;

// ── API helpers ──────────────────────────────────────────────────────────────
async function apiFetch(path, opts = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(JSON.stringify(err));
  }
  if (res.status === 204) return null;
  return res.json();
}

// ── Toast ────────────────────────────────────────────────────────────────────
function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`toast ${toast.type}`}>{toast.message}</div>;
}

// ── Confirm Modal ────────────────────────────────────────────────────────────
function ConfirmModal({ item, onConfirm, onCancel }) {
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Confirm Delete</span>
          <button className="modal-close" onClick={onCancel}>×</button>
        </div>
        <div className="modal-body">
          <p className="confirm-text">Are you sure you want to delete <strong>"{item}"</strong>?</p>
          <p className="confirm-sub">This action cannot be undone.</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

// ── Book Form Modal ──────────────────────────────────────────────────────────
function BookModal({ book, authors, onSave, onClose }) {
  const [form, setForm] = useState(
    book || { title: "", author: "", published_year: "", isbn: "", theme: "" }
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.author) e.author = "Author is required";
    if (!form.published_year) e.published_year = "Year is required";
    if (!form.isbn.trim()) e.isbn = "ISBN is required";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) return setErrors(e);
    setSaving(true);
    try {
      const payload = { ...form, published_year: Number(form.published_year), author: Number(form.author) };
      if (book?.id) {
        await apiFetch(`/books/${book.id}/`, { method: "PUT", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/books/", { method: "POST", body: JSON.stringify(payload) });
      }
      onSave();
    } catch (err) {
      setErrors({ api: "Failed to save. Check your input." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{book?.id ? "Edit Book" : "Add Book"}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {errors.api && <p className="error-msg" style={{marginBottom:14}}>{errors.api}</p>}
          <div className="field">
            <label>Title</label>
            <input className="input" value={form.title} onChange={e => set("title", e.target.value)} placeholder="e.g. Clean Code" />
            {errors.title && <p className="error-msg">{errors.title}</p>}
          </div>
          <div className="field">
            <label>Author</label>
            <select className="input" value={form.author} onChange={e => set("author", e.target.value)}>
              <option value="">— Select author —</option>
              {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            {errors.author && <p className="error-msg">{errors.author}</p>}
          </div>
          <div className="field">
            <label>Published Year</label>
            <input className="input" type="number" value={form.published_year} onChange={e => set("published_year", e.target.value)} placeholder="e.g. 2008" />
            {errors.published_year && <p className="error-msg">{errors.published_year}</p>}
          </div>
          <div className="field">
            <label>ISBN</label>
            <input className="input" value={form.isbn} onChange={e => set("isbn", e.target.value)} placeholder="e.g. 9780132350884" />
            {errors.isbn && <p className="error-msg">{errors.isbn}</p>}
          </div>
          <div className="field">
            <label>Theme</label>
            <input className="input" value={form.theme} onChange={e => set("theme", e.target.value)} placeholder="e.g. Software Engineering" />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit} disabled={saving}>
            {saving ? "Saving..." : book?.id ? "Update" : "Add Book"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Author Form Modal ────────────────────────────────────────────────────────
function AuthorModal({ author, onSave, onClose }) {
  const [form, setForm] = useState(author || { name: "", bio: "", birth_year: "", nationality: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.name.trim()) return setErrors({ name: "Name is required" });
    setSaving(true);
    try {
      const payload = { ...form, birth_year: form.birth_year ? Number(form.birth_year) : null };
      if (author?.id) {
        await apiFetch(`/authors/${author.id}/`, { method: "PUT", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/authors/", { method: "POST", body: JSON.stringify(payload) });
      }
      onSave();
    } catch {
      setErrors({ api: "Failed to save." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{author?.id ? "Edit Author" : "Add Author"}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {errors.api && <p className="error-msg" style={{marginBottom:14}}>{errors.api}</p>}
          <div className="field">
            <label>Name</label>
            <input className="input" value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Robert C. Martin" />
            {errors.name && <p className="error-msg">{errors.name}</p>}
          </div>
          <div className="field">
            <label>Nationality</label>
            <input className="input" value={form.nationality} onChange={e => set("nationality", e.target.value)} placeholder="e.g. American" />
          </div>
          <div className="field">
            <label>Birth Year</label>
            <input className="input" type="number" value={form.birth_year} onChange={e => set("birth_year", e.target.value)} placeholder="e.g. 1952" />
          </div>
          <div className="field">
            <label>Bio</label>
            <textarea className="input" rows={3} value={form.bio} onChange={e => set("bio", e.target.value)} placeholder="Short biography..." style={{resize:"vertical"}} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit} disabled={saving}>
            {saving ? "Saving..." : author?.id ? "Update" : "Add Author"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Books Tab ────────────────────────────────────────────────────────────────
function BooksTab({ authors, showToast }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterAuthor, setFilterAuthor] = useState("");
  const [filterTheme, setFilterTheme] = useState("");
  const [modal, setModal] = useState(null); // null | { mode: 'add'|'edit', book? }
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterAuthor) params.set("author", filterAuthor);
      if (filterTheme) params.set("theme", filterTheme);
      const data = await apiFetch(`/books/${params.toString() ? "?" + params : ""}`);
      setBooks(Array.isArray(data) ? data : data.results || []);
    } catch { showToast("Failed to load books", "error"); }
    finally { setLoading(false); }
  }, [filterAuthor, filterTheme]);

  useEffect(() => { load(); }, [load]);

  const authorName = (id) => authors.find(a => a.id === id)?.name || id;

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    authorName(b.author).toLowerCase().includes(search.toLowerCase())
  );

  const deleteBook = async (id) => {
    try {
      await apiFetch(`/books/${id}/`, { method: "DELETE" });
      showToast("Book deleted", "success");
      load();
    } catch { showToast("Failed to delete", "error"); }
    setConfirm(null);
  };

  return (
    <>
      <div className="toolbar">
        <input className="search-input" placeholder="Search by title or author..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="search-input" style={{flex:"0 0 180px"}} value={filterAuthor} onChange={e => setFilterAuthor(e.target.value)}>
          <option value="">All Authors</option>
          {authors.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
        </select>
        <input className="search-input" style={{flex:"0 0 160px"}} placeholder="Filter by theme..." value={filterTheme} onChange={e => setFilterTheme(e.target.value)} />
        <button className="btn btn-primary" onClick={() => setModal({ mode: "add" })}>+ Add Book</button>
      </div>

      {loading ? (
        <div className="loading">Loading books...</div>
      ) : filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">📚</div>
          <div className="empty-text">No books found</div>
          <div className="empty-sub">Try a different search or add a new book.</div>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Author</th>
                <th>Year</th>
                <th>Theme</th>
                <th>ISBN</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => (
                <tr key={b.id}>
                  <td style={{color:"var(--muted)", fontSize:11}}>{i + 1}</td>
                  <td>
                    <div className="book-title">{b.title}</div>
                  </td>
                  <td>{b.author_name || authorName(b.author)}</td>
                  <td><span className="badge">{b.published_year}</span></td>
                  <td>{b.theme ? <span className="badge">{b.theme}</span> : "—"}</td>
                  <td style={{fontSize:11, color:"var(--muted)", fontFamily:"monospace"}}>{b.isbn}</td>
                  <td>
                    <div className="td-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => setModal({ mode: "edit", book: b })}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setConfirm({ id: b.id, name: b.title })}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <BookModal
          book={modal.book}
          authors={authors}
          onClose={() => setModal(null)}
          onSave={() => { setModal(null); load(); showToast(modal.mode === "add" ? "Book added!" : "Book updated!", "success"); }}
        />
      )}
      {confirm && (
        <ConfirmModal
          item={confirm.name}
          onConfirm={() => deleteBook(confirm.id)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </>
  );
}

// ── Authors Tab ──────────────────────────────────────────────────────────────
function AuthorsTab({ onAuthorsChange, showToast }) {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch("/authors/");
      const list = Array.isArray(data) ? data : data.results || [];
      setAuthors(list);
      onAuthorsChange(list);
    } catch { showToast("Failed to load authors", "error"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = authors.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  const deleteAuthor = async (id) => {
    try {
      await apiFetch(`/authors/${id}/`, { method: "DELETE" });
      showToast("Author deleted", "success");
      load();
    } catch { showToast("Cannot delete — author may have books assigned.", "error"); }
    setConfirm(null);
  };

  return (
    <>
      <div className="toolbar">
        <input className="search-input" placeholder="Search authors..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className="btn btn-primary" onClick={() => setModal({ mode: "add" })}>+ Add Author</button>
      </div>

      {loading ? (
        <div className="loading">Loading authors...</div>
      ) : filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">✍️</div>
          <div className="empty-text">No authors found</div>
          <div className="empty-sub">Add your first author to get started.</div>
        </div>
      ) : (
        <div className="author-grid">
          {filtered.map(a => (
            <div className="author-card" key={a.id}>
              <div className="author-name">{a.name}</div>
              <div className="author-meta">
                {[a.nationality, a.birth_year && `b. ${a.birth_year}`].filter(Boolean).join(" · ")}
              </div>
              {a.bio && <div className="author-bio">{a.bio}</div>}
              <div className="author-books-count">
                {a.books?.length || 0} book{a.books?.length !== 1 ? "s" : ""}
              </div>
              <div className="author-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setModal({ mode: "edit", author: a })}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => setConfirm({ id: a.id, name: a.name })}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <AuthorModal
          author={modal.author}
          onClose={() => setModal(null)}
          onSave={() => { setModal(null); load(); showToast(modal.mode === "add" ? "Author added!" : "Author updated!", "success"); }}
        />
      )}
      {confirm && (
        <ConfirmModal
          item={confirm.name}
          onConfirm={() => deleteAuthor(confirm.id)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("books");
  const [authors, setAuthors] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="header">
          <div>
            <h1 className="header-title">Books<span>API</span></h1>
            <p className="header-sub">Library Management Interface</p>
          </div>
          <nav className="tabs">
            <button className={`tab ${tab === "books" ? "active" : ""}`} onClick={() => setTab("books")}>📚 Books</button>
            <button className={`tab ${tab === "authors" ? "active" : ""}`} onClick={() => setTab("authors")}>✍️ Authors</button>
          </nav>
        </header>

        {tab === "books" && <BooksTab authors={authors} showToast={showToast} />}
        {tab === "authors" && <AuthorsTab onAuthorsChange={setAuthors} showToast={showToast} />}
      </div>
      <Toast toast={toast} />
    </>
  );
}