import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import React, { FormEvent, useEffect, useRef, useState } from "react";

import styles from "./contact.module.css";

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SCRIPT_ID = "cloudflare-turnstile";

export default function Contact() {
  const { siteConfig } = useDocusaurusContext();
  const siteKey = (siteConfig.customFields?.turnstileSiteKey as string) || "";
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>();
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!siteKey) return undefined;
    const mount = () => {
      if (!window.turnstile || !widgetRef.current || widgetId.current) return;
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        theme: "auto",
        size: "flexible",
        action: "docs-contact",
        callback: setToken,
        "error-callback": () => setToken(""),
        "expired-callback": () => setToken(""),
      });
    };
    // Cloudflare's script loads only on this page, so other pages send nothing to Cloudflare.
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", mount);
    mount();
    return () => {
      script?.removeEventListener("load", mount);
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [siteKey]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          turnstileToken: token,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Message could not be sent.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Message could not be sent.");
      setStatus("error");
    } finally {
      setToken("");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  }

  return (
    <Layout title="Contact" description="Get in touch about Console Table Printer">
      <main className="container margin-vert--lg">
        <h1>Contact</h1>
        <p>
          Questions about the docs or a privacy request? Send a message. For bugs and feature
          requests, please open an issue on GitHub instead.
        </p>
        <form className={styles.form} onSubmit={onSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" required maxLength={100} autoComplete="name" />

          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={6} />

          <div ref={widgetRef} className={styles.widget} />
          {!siteKey && <p>The contact form is not available right now.</p>}

          <button
            type="submit"
            className="button button--primary"
            disabled={!siteKey || !token || status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {status === "sent" && <p role="status">Thanks, your message was sent.</p>}
          {status === "error" && <p role="alert" className={styles.error}>{error}</p>}
        </form>
        <p className={styles.note}>
          Your name, email and message are used only to answer you. See the{" "}
          <Link to="/privacy">privacy notice</Link>.
        </p>
      </main>
    </Layout>
  );
}
