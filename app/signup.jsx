"use client";

import { useEffect, useRef, useState } from "react";

export function NewsletterSignup({ formId }) {
  const containerRef = useRef(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!formId || !containerRef.current) return;
    const host = containerRef.current;
    host.innerHTML = "";
    const placeholder = document.createElement("div");
    placeholder.setAttribute("data-sequenzy-form", formId);
    const script = document.createElement("script");
    script.src = `https://api.sequenzy.com/api/v1/forms/${encodeURIComponent(formId)}/embed.js`;
    script.async = true;
    host.appendChild(placeholder);
    host.appendChild(script);
    return () => {
      host.innerHTML = "";
    };
  }, [formId]);

  if (formId) {
    return <div ref={containerRef} className="embed-host" />;
  }

  return (
    <form
      className="demo-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setSubmitted(true);
      }}
    >
      {submitted ? (
        <p className="demo-success">
          Subscribed in demo mode ({email.trim()}). Set <code>SEQUENZY_FORM_ID</code> to connect a live Sequenzy form.
        </p>
      ) : (
        <>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-label="Email address"
          />
          <button type="submit">Subscribe</button>
        </>
      )}
    </form>
  );
}
