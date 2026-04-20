"use client";

import { useState, useEffect } from "react";

const SOCIALS = [
  {
    name: "YouTube",
    url: "https://youtube.com/@mlkstreets",
    icon: "M21.8 8s-.2-1.4-.8-2c-.7-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .2c-.4 0-1.3.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.7.8 1.7.8 2.2.9 1.6.1 6.8.2 6.8.2s4.2 0 7-.2c.4 0 1.3-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5c0-1.6-.2-3.2-.2-3.2zM9.9 15V9.2l5.4 2.9L9.9 15z",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/themlkstreets",
    icon: "M12 2.2c2.7 0 3 0 4.1.1 1 0 1.5.2 1.9.3.5.2.8.4 1.1.7.3.3.6.7.7 1.1.1.4.3.9.3 1.9 0 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.5-.3 1.9-.2.5-.4.8-.7 1.1-.3.3-.7.6-1.1.7-.4.1-.9.3-1.9.3-1.1 0-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.5-.2-1.9-.3-.5-.2-.8-.4-1.1-.7-.3-.3-.6-.7-.7-1.1-.1-.4-.3-.9-.3-1.9 0-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c0-1 .2-1.5.3-1.9.2-.5.4-.8.7-1.1.3-.3.7-.6 1.1-.7.4-.1.9-.3 1.9-.3 1.1 0 1.4-.1 4.1-.1zm0-1.7c-2.7 0-3.1 0-4.2.1s-1.8.2-2.5.5c-.7.3-1.2.6-1.8 1.2-.6.6-.9 1.1-1.2 1.8-.3.7-.4 1.4-.5 2.5S1.7 8.8 1.7 12s0 3.6.1 4.2c.1 1.1.2 1.8.5 2.5.3.7.6 1.2 1.2 1.8.6.6 1.1.9 1.8 1.2.7.3 1.4.4 2.5.5h4.2c3.2 0 3.6 0 4.2-.1s1.8-.2 2.5-.5c.7-.3 1.2-.6 1.8-1.2.6-.6.9-1.1 1.2-1.8.3-.7.4-1.4.5-2.5s.1-1.5.1-4.2 0-3.6-.1-4.2-.2-1.8-.5-2.5c-.3-.7-.6-1.2-1.2-1.8-.6-.6-1.1-.9-1.8-1.2-.7-.3-1.4-.4-2.5-.5C15.1.5 14.7.5 12 .5zm0 5.6a5.9 5.9 0 100 11.8 5.9 5.9 0 000-11.8zm0 9.7a3.8 3.8 0 110-7.7 3.8 3.8 0 010 7.7zm7.4-9.9a1.4 1.4 0 11-2.8 0 1.4 1.4 0 012.8 0z",
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@mlkstreets",
    icon: "M19.3 6.4a4.8 4.8 0 01-3-1.1 4.8 4.8 0 01-1.7-3.2h-3.4v13.6a2.8 2.8 0 01-2.8 2.7 2.8 2.8 0 01-2.8-2.8 2.8 2.8 0 012.8-2.8c.3 0 .6 0 .9.1V9.4a6.3 6.3 0 00-.9-.1 6.2 6.2 0 00-6.2 6.3 6.2 6.2 0 006.2 6.2 6.2 6.2 0 006.2-6.2V9.3a8.2 8.2 0 004.7 1.5V7.4a4.8 4.8 0 01-1.7-.4 5 5 0 01-1.3-.6z",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/MLKSTREETS/",
    icon: "M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z",
  },
  {
    name: "X",
    url: "https://x.com/themlkstreets",
    icon: "M18.2 2.3h3.5l-7.6 8.7L23 21.7h-7l-5.5-7.2-6.3 7.2H.7l8.1-9.3L.4 2.3h7.2l5 6.6 5.6-6.6zm-1.2 17.4h1.9L6.5 4.3H4.4l12.6 15.4z",
  },
];

export default function Home() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = () => {
    if (email.includes("@")) {
      setSubmitted(true);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#ffffff",
        fontFamily: "var(--font-poppins), 'Helvetica Neue', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Atmospheric red glow top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "200px",
          background:
            "linear-gradient(180deg, rgba(139,0,0,0.15) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Atmospheric red glow bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "120px",
          background:
            "linear-gradient(0deg, rgba(139,0,0,0.1) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Main content */}
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
          textAlign: "center",
          maxWidth: "640px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Brand mark — 3 bars */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
            marginBottom: "2.5rem",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.5s ease 0.3s",
          }}
        >
          {[1, 0.55, 0.25].map((op, i) => (
            <div
              key={i}
              style={{
                width: "80px",
                height: "6px",
                borderRadius: "3px",
                background: `rgba(192, 57, 43, ${op})`,
              }}
            />
          ))}
        </div>

        {/* Title */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition:
              "all 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.4s",
            marginBottom: "0.5rem",
          }}
        >
          <span
            style={{
              fontSize: "clamp(3rem, 10vw, 5.5rem)",
              fontWeight: 700,
              letterSpacing: "-2px",
              lineHeight: 1,
            }}
          >
            MLK
          </span>
          <span
            style={{
              fontSize: "clamp(1.8rem, 5.5vw, 3.2rem)",
              fontWeight: 200,
              color: "#6a6a6a",
              marginLeft: "0.4em",
              letterSpacing: "2px",
            }}
          >
            STREETS
          </span>
        </div>

        {/* Red accent line */}
        <div
          style={{
            width: visible ? "160px" : "0px",
            height: "2px",
            background: "#c0392b",
            margin: "1.2rem auto 1.5rem",
            transition: "width 1s ease 0.8s",
          }}
        />

        {/* Tagline */}
        <p
          style={{
            fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
            color: "#555",
            letterSpacing: "3px",
            fontWeight: 300,
            textTransform: "uppercase",
            marginBottom: "3rem",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1s",
          }}
        >
          Every city has one. Not every story gets told.
        </p>

        {/* Coming Soon */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.2s",
            marginBottom: "1rem",
          }}
        >
          <span
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              fontWeight: 500,
              color: "#c0392b",
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          >
            Coming Soon
          </span>
        </div>

        <p
          style={{
            fontSize: "0.8rem",
            color: "#3a3a3a",
            letterSpacing: "4px",
            textTransform: "uppercase",
            fontWeight: 400,
            marginBottom: "3rem",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.3s",
          }}
        >
          True Crime Documentary Series
        </p>

        {/* Description */}
        <p
          style={{
            fontSize: "clamp(0.9rem, 2vw, 1rem)",
            color: "#777",
            lineHeight: 1.8,
            maxWidth: "480px",
            margin: "0 auto 3rem",
            fontWeight: 300,
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.4s",
          }}
        >
          Over 900 streets in America bear the name of Dr. Martin Luther King
          Jr. Behind every street sign, there are stories that never made it
          past the local news. We&apos;re telling them — state by state, street
          by street.
        </p>

        {/* Email signup */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.6s",
            marginBottom: "3rem",
          }}
        >
          {!submitted ? (
            <div>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#555",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "0.8rem",
                }}
              >
                Get notified when Episode 1 drops
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "0",
                  maxWidth: "420px",
                  margin: "0 auto",
                  border: "1px solid #222",
                  borderRadius: "4px",
                  overflow: "hidden",
                  background: "#111",
                }}
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSubmit();
                  }}
                  style={{
                    flex: 1,
                    padding: "14px 16px",
                    background: "transparent",
                    border: "none",
                    color: "#ccc",
                    fontSize: "0.9rem",
                    fontFamily: "inherit",
                    outline: "none",
                  }}
                />
                <button
                  onClick={handleSubmit}
                  style={{
                    padding: "14px 24px",
                    background: "#c0392b",
                    border: "none",
                    color: "#fff",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Notify Me
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{
                padding: "16px 24px",
                border: "1px solid #1a3a1a",
                borderRadius: "4px",
                background: "rgba(39, 174, 96, 0.08)",
              }}
            >
              <p style={{ color: "#27ae60", fontSize: "0.9rem", margin: 0 }}>
                You&apos;re on the list. We&apos;ll let you know when
                it&apos;s time.
              </p>
            </div>
          )}
        </div>

        {/* Social links */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.5rem",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.8s",
            marginBottom: "3rem",
          }}
        >
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              title={s.name}
              className="social-icon"
              style={{
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                border: "1px solid #222",
                color: "#555",
                transition: "all 0.3s ease",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d={s.icon} />
              </svg>
            </a>
          ))}
        </div>

        {/* Footer */}
        <p
          style={{
            fontSize: "0.7rem",
            color: "#2a2a2a",
            letterSpacing: "1px",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 2s",
          }}
        >
          &copy; 2026 MLK Streets. All rights reserved.
        </p>
      </div>
    </div>
  );
}
