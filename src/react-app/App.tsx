// src/react-app/App.tsx

import { useState, type ChangeEvent } from "react";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("3D Cartoon");
  const [format, setFormat] = useState("9:16");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  const styles = ["3D Cartoon", "Cute 3D", "3D Cinematic", "3D Comedy"];

  function handleGenerate() {
    if (!prompt.trim()) {
      setMessage("Yuk, tulis ide animasimu terlebih dahulu!");
      return;
    }

    setMessage("Studio siap! Mesin animasi AI akan segera dihubungkan.");
  }

  function handleRemoveImage() {
    if (image) {
      URL.revokeObjectURL(image);
      setImage("");
    }
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      if (image) URL.revokeObjectURL(image);

      setImage(URL.createObjectURL(file));
      setMessage("");
    }
  }

  return (
    <main className="motionova">
      <nav className="topbar">
        <a className="logo" href="#">
          ✦ Motionova<span>AI</span>
        </a>
        <span className="nav-label">Your 3D Animation World</span>
      </nav>

      <section className="hero">
        <div className="hero-bubble bubble-one">✨</div>
        <div className="hero-bubble bubble-two">☁️</div>

        <div className="hero-content">
          <span className="eyebrow">
            WELCOME TO YOUR CREATIVE WORLD
          </span>

          <h1>
            Your imagination,
            <span>comes to life!</span>
          </h1>

          <p>
            Ubah ide sederhana menjadi animasi 3D yang seru.
            Ceritakan imajinasimu, dan mulai berkreasi!
          </p>

          <a className="start-button" href="#create">
            Mulai Berkreasi ✨
          </a>
        </div>

        <div className="hero-art">
          <div className="art-cloud">☁️</div>
          <div className="art-character">🐻</div>
          <div className="art-star">⭐</div>
          <div className="art-platform"></div>
        </div>
      </section>

      <section className="creator" id="create">
        <div className="section-title">
          <span>🎨 CREATIVE STUDIO</span>
          <h2>Ayo buat animasimu!</h2>
          <p>Ikuti langkah sederhana di bawah ini.</p>
        </div>

        <div className="creator-card">
          <div className="step-title">
            <span className="step-number">1</span>
            <div>
              <h3>Ceritakan idemu</h3>
              <p>Apa yang ingin kamu animasikan?</p>
            </div>
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Contoh: Seekor beruang kecil berpetualang di hutan ajaib..."
            rows={4}
          />

          <div className="step-title">
            <span className="step-number">2</span>
            <div>
              <h3>Pilih gaya animasi</h3>
              <p>Sesuaikan dengan imajinasimu.</p>
            </div>
          </div>

          <div className="style-options">
            {styles.map((item) => (
              <button
                type="button"
                key={item}
                className={
                  style === item
                    ? "style-option selected"
                    : "style-option"
                }
                onClick={() => setStyle(item)}
              >
                {item === "3D Cartoon"
                  ? "🐻"
                  : item === "Cute 3D"
                  ? "🐰"
                  : item === "3D Cinematic"
                  ? "🏰"
                  : "🐸"}
                <span>{item}</span>
              </button>
            ))}
          </div>

          <div className="step-title">
            <span className="step-number">3</span>
            <div>
              <h3>Atur ukuran video</h3>
              <p>Pilih format sesuai kebutuhan.</p>
            </div>
          </div>

          <div className="format-options">
            {["9:16", "16:9", "1:1"].map((item) => (
              <button
                type="button"
                key={item}
                className={
                  format === item ? "format selected" : "format"
                }
                onClick={() => setFormat(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="step-title">
            <span className="step-number">4</span>
            <div>
              <h3>Tambahkan gambar referensi</h3>
              <p>Opsional, unggah gambar karakter yang kamu inginkan.</p>
            </div>
          </div>

          <div className="upload-area">
            <label className="image-upload">
              {image ? (
                <>
                  <img
                    className="uploaded-preview"
                    src={image}
                    alt="Preview gambar"
                  />
                  <strong>Gambar berhasil dipilih</strong>
                </>
              ) : (
                <>
                  <span className="upload-icon">📸</span>
                  <strong>Upload gambar di sini</strong>
                  <small>PNG, JPG, atau WEBP</small>
                </>
              )}

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handleImageChange}
              />
            </label>

            {image && (
              <button
                type="button"
                className="remove-image"
                onClick={handleRemoveImage}
              >
                ✕ Hapus gambar
              </button>
            )}
          </div>

          <button
            type="button"
            className="generate-button"
            onClick={handleGenerate}
          >
            ✨ Buat Animasi Sekarang
          </button>

          {message && <p className="message">{message}</p>}
        </div>
      </section>

      <section className="preview">
        <div className="section-title">
          <span>🎬 YOUR CREATION</span>
          <h2>Hasil karyamu</h2>
          <p>Animasi yang berhasil dibuat akan muncul di sini.</p>
        </div>

        <div className="preview-box">
          <div className="preview-emoji">🌈</div>
          <h3>Petualangan dimulai di sini!</h3>
          <p>Ide kreatifmu akan segera menjadi animasi 3D.</p>
          <span>{style} · {format}</span>
        </div>
      </section>

      <footer>
        <div className="logo">
          ✦ Motionova<span>AI</span>
        </div>
        <p>Imagine it. Animate it. Share it.</p>
        <small>© 2026 Motionova AI</small>
      </footer>
    </main>
  );
}

export default App;
