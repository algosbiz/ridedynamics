"use client";

import { useState, type FormEvent } from "react";
import { contactInfo } from "@/data/contact";

// The enquiry form. There is no mail server behind the site, so sending
// opens the visitor's own email app with the enquiry filled in.
export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const bike = String(form.get("bike") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Ride Dynamics enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}${bike ? `\nBike: ${bike}` : ""}\n\n${message}`,
    );
    window.location.href = `mailto:${contactInfo.emails[0]}?subject=${subject}&body=${body}`;
    setPrepared(true);
  }
  return (
    <form className="form" onSubmit={submit}>
      <label className="field">
        <span className="field__label mono">Your name</span>
        <input
          className="field__input"
          name="name"
          autoComplete="name"
          required
          maxLength={120}
        />
      </label>
      <label className="field">
        <span className="field__label mono">Email</span>
        <input
          className="field__input"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label className="field form__wide">
        <span className="field__label mono">
          Bike <span className="field__optional">(make, model and year, optional)</span>
        </span>
        <input className="field__input" name="bike" maxLength={160} />
      </label>
      <label className="field form__wide">
        <span className="field__label mono">Your enquiry</span>
        <textarea
          className="field__input"
          name="message"
          rows={5}
          required
          maxLength={5000}
        />
      </label>
      <div className="form__wide form__submit">
        <button className="btn" type="submit">
          Send enquiry
        </button>
        {/* The page cannot tell whether an email app really opened, so
            after sending it says what should have happened and gives the
            address and phone number as a way through either way. */}
        <p className="form__note" role="status">
          {prepared ? (
            <>
              Your email app should now show the enquiry, ready to send. If it
              did not open, email{" "}
              <a href={`mailto:${contactInfo.emails[0]}`}>
                {contactInfo.emails[0]}
              </a>{" "}
              or call <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>.
            </>
          ) : (
            "Opens your email app with your enquiry filled in."
          )}
        </p>
      </div>
    </form>
  );
}
