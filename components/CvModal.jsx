"use client";

import { useEffect, useRef, useState } from "react";

// One modal for the whole site. Any element with a `data-cv` attribute opens it.
export default function CvModal() {
  const dialogRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest("[data-cv]")) return;
      setStatus("idle");
      setError("");
      dialogRef.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <dialog ref={dialogRef} className="cv-modal" aria-labelledby="cv-modal-title">
      <button
        type="button"
        className="cv-modal-close"
        onClick={() => dialogRef.current.close()}
      >
        Close
      </button>
      <h2 id="cv-modal-title">Get my resume</h2>

      {status === "sent" ? (
        <p role="status">Sent. Please check your inbox, and your spam folder too.</p>
      ) : (
        <form onSubmit={onSubmit}>
          <p>Enter your details and I will email my resume to you right away.</p>
          <label>
            Name
            <input name="name" required maxLength={80} autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required maxLength={254} autoComplete="email" />
          </label>
          {/* Hidden from people. Bots fill it in. */}
          <input
            name="website"
            className="cv-modal-trap"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          {error ? <p role="alert" className="cv-modal-error">{error}</p> : null}
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Email me the resume"}
          </button>
        </form>
      )}
    </dialog>
  );
}
