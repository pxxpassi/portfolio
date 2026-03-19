"use client";
// src/app/connect/page.tsx
import { useState, useRef } from "react";
import { sendContactMessage } from "@/lib/contact";
import { CatIcon, StarSmall, IceCreamIcon, StarIcon, GithubIcon, PinterestIcon, LinkedInIcon, ReadCVIcon, WebsiteIcon, EmailIcon, HeartIcon, ConnectIcon } from "@/components/ui/Icons";
import MarqueeTicker from "@/components/ui/MarqueeTicker";

const tickerItems = [
  "say hello",
  "don't be shy",
  "i read every message",
  "cats welcome",
  "collabs open",
  "coffee chats yes please",
  "freelance inquiries welcome",
];

const socialLinks = [
  { label: "github", href: "https://github.com/pxxpassi", emoji: <GithubIcon size={25}/>, color: "#1B3A5C", bg: "#C5E3F0" },
  { label: "pinterest", href: "https://in.pinterest.com/purvippassi/", emoji: <PinterestIcon size={25}/>, color: "#1B3A5C", bg: "#F4A96A" },
  { label: "linkedin", href: "https://www.linkedin.com/in/pxxpassi/", emoji: <LinkedInIcon size={25}/>, color: "#FAF6EF", bg: "#1B3A5C" },
  { label: "read.cv", href: "https://read.cv", emoji: <ReadCVIcon size={25}/>, color: "#1B3A5C", bg: "#FDD5A8" },
];

type FormState = "idle" | "loading" | "success" | "error";

export default function ConnectPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("all fields are required!");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("hmm, that email looks a lil off... can you double-check it?");
      return;
    }
    setError("");
    setFormState("loading");

    try {
      await sendContactMessage({ name: name.trim(), email: email.trim(), message: message.trim() });
      setFormState("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setFormState("error");
    }
  };

  const inputStyle = {
    background: "#FFFDF8",
    border: "2.5px solid #1B3A5C",
    borderRadius: "14px",
    boxShadow: "3px 3px 0px #1B3A5C",
    fontFamily: "var(--font-body)",
    color: "#1B3A5C",
    padding: "12px 16px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
    transition: "box-shadow 0.15s ease",
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="px-4 pt-10 pb-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-3xl animate-bounce-slow inline-block"><ConnectIcon size={30}/></span>
            <h1
              className="text-5xl md:text-6xl font-display"
              style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
            >
              connect w me
            </h1>
            <span className="text-3xl animate-bounce-slow inline-block"><ConnectIcon size={30}/></span>
          </div>
          <p
            className="text-base max-w-md mx-auto"
            style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
          >
            whether it&apos;s a collab, a job thing, or just to say hi - my inbox
            is always open. i reply to everything (eventually <HeartIcon size={20} className="inline-block"/>)
          </p>
        </div>
      </section>

      <MarqueeTicker items={tickerItems} bgColor="#F4A96A" textColor="#1B3A5C" />

      {/* Content */}
      <section className="px-4 py-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-start">

          {/* Left — form */}
          <div ref={formRef}>
            {formState === "success" ? (
              <div
                className="rounded-3xl p-10 text-center"
                style={{
                  background: "#E3F2F9",
                  border: "2.5px solid #1B3A5C",
                  boxShadow: "6px 6px 0px #1B3A5C",
                }}
              >
                <div className="text-6xl mb-4 animate-bounce-slow">🎉</div>
                <h2
                  className="text-3xl font-display mb-3"
                  style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                >
                  message sent!
                </h2>
                <p
                  className="text-sm mb-6"
                  style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
                >
                  purvi&apos;s cat, chihiro, will personally deliver your message. probably.
                  expect a reply soon! ✨
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="btn-bouncy px-6 py-2.5 rounded-xl text-sm font-semibold"
                  style={{
                    background: "#1B3A5C",
                    color: "#FAF6EF",
                    border: "2px solid #1B3A5C",
                    boxShadow: "3px 3px 0px #F4A96A",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  send another 💌
                </button>
              </div>
            ) : (
              <div
                className="rounded-3xl p-8"
                style={{
                  background: "#FFFDF8",
                  border: "2.5px solid #1B3A5C",
                  boxShadow: "6px 6px 0px #1B3A5C",
                }}
              >
                <h2
                  className="text-2xl font-display mb-6"
                  style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                >
                  drop me a note, won&apos;t you?
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5 ml-1"
                      style={{ fontFamily: "var(--font-mono)", color: "#4A7FA5" }}
                    >
                      your name
                    </label>
                    <input
                      type="text"
                      placeholder="what should i call you?"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.boxShadow = "3px 3px 0px #F4A96A")}
                      onBlur={(e) => (e.target.style.boxShadow = "3px 3px 0px #1B3A5C")}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5 ml-1"
                      style={{ fontFamily: "var(--font-mono)", color: "#4A7FA5" }}
                    >
                      your email
                    </label>
                    <input
                      type="email"
                      placeholder="so i can write back!"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.boxShadow = "3px 3px 0px #F4A96A")}
                      onBlur={(e) => (e.target.style.boxShadow = "3px 3px 0px #1B3A5C")}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5 ml-1"
                      style={{ fontFamily: "var(--font-mono)", color: "#4A7FA5" }}
                    >
                      your message
                    </label>
                    <textarea
                      rows={5}
                      placeholder="say hi, pitch a collab, share a meme..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                      onFocus={(e) => (e.target.style.boxShadow = "3px 3px 0px #F4A96A")}
                      onBlur={(e) => (e.target.style.boxShadow = "3px 3px 0px #1B3A5C")}
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <p
                      className="text-xs px-3 py-2 rounded-xl"
                      style={{
                        background: "#FDD5A8",
                        border: "2px solid #1B3A5C",
                        fontFamily: "var(--font-body)",
                        color: "#1B3A5C",
                      }}
                    >
                      {error}
                    </p>
                  )}

                  {formState === "error" && (
                    <p
                      className="text-xs px-3 py-2 rounded-xl"
                      style={{
                        background: "#FDD5A8",
                        border: "2px solid #1B3A5C",
                        fontFamily: "var(--font-body)",
                        color: "#1B3A5C",
                      }}
                    >
                      something went wrong, try again?
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="btn-bouncy w-full py-3 rounded-xl font-semibold text-sm mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{
                      background: formState === "loading" ? "#89C4E1" : "#1B3A5C",
                      color: "#FAF6EF",
                      border: "2.5px solid #1B3A5C",
                      boxShadow: "4px 4px 0px #F4A96A",
                      fontFamily: "var(--font-display)",
                      fontSize: "16px",
                    }}
                  >
                    {formState === "loading" ? "sending..." : "send it!"}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right — info + socials */}
          <div className="space-y-10">
            {/* Cat decoration + vibe text */}
            <div
              className="rounded-3xl p-6 text-center relative overflow-hidden"
              style={{
                background: "#1B3A5C",
                border: "2.5px solid #1B3A5C",
                boxShadow: "6px 6px 0px #F4A96A",
              }}
            >
              <div className="flex justify-center gap-4 mb-4 relative z-10">
                <div className="animate-float" style={{ animationDelay: "1s" }}>
                  <StarIcon size={48} />
                </div>
                <div className="animate-float">
                  <CatIcon size={48} />
                </div>
                <div className="animate-float-slow" style={{ animationDelay: "0.5s" }}>
                  <IceCreamIcon size={44} />
                </div>
              </div>
              <h3
                className="text-xl font-display mb-2 relative z-10"
                style={{ fontFamily: "var(--font-display)", color: "#FAF6EF" }}
              >
                let&apos;s build something cute together
              </h3>
              <p
                className="text-sm relative z-10"
                style={{ fontFamily: "var(--font-body)", color: "#89C4E1" }}
              >
                open to freelance, full-time roles, and interesting side projects.
                especially if they involve cats. 
              </p>
            </div>

            {/* Social links */}
            <div className="pt-6">
              <h3
                className="text-xl font-display mb-4 flex items-center justify-start gap-2"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                find me around the web 
                <WebsiteIcon size={20} />
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bouncy flex items-center gap-2 px-4 py-3 rounded-xl"
                    style={{
                      background: link.bg,
                      color: link.color,
                      border: "2.5px solid #1B3A5C",
                      boxShadow: "3px 3px 0px #1B3A5C",
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "14px",
                      textDecoration: "none",
                    }}
                  >
                    <span>{link.emoji}</span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Direct email */}
            <div
              className="rounded-2xl px-5 py-4 flex items-center gap-3"
              style={{
                background: "#E3F2F9",
                border: "2px solid #1B3A5C",
                boxShadow: "3px 3px 0px #1B3A5C",
              }}
            >
              <span className="text-xl"><EmailIcon size={20}/></span>
              <div>
                <p
                  className="text-xs mb-0.5"
                  style={{ fontFamily: "var(--font-mono)", color: "#4A7FA5" }}
                >
                  or email directly
                </p>
                <a
                  href="mailto:purvipassi28@gmail.com"
                  className="text-sm font-semibold wavy"
                  style={{ fontFamily: "var(--font-mono)", color: "#1B3A5C" }}
                >
                  purvipassi28@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
