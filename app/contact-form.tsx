"use client";

import { contactEmail, services } from "./offer";
import { inquiryEmail } from "./inquiry-email.mjs";
import { FormEvent, useState } from "react";

type FormStatus = "idle" | "submitting" | "delayed" | "success" | "error";

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${contactEmail}`;

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const sending = status === "submitting" || status === "delayed";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (sending || !form.reportValidity()) {
      return;
    }

    setStatus("submitting");
    const delay = window.setTimeout(() => setStatus("delayed"), 10000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: new FormData(form),
      });

      const result = (await response.json()) as {
        success?: boolean | string;
      };

      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error("The form service did not accept the request.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(delay);
    }
  }

  return (
    <form
      className="contact-form"
      action={`https://formsubmit.co/${contactEmail}`}
      method="POST"
      onSubmit={handleSubmit}
    >
      <h3>Request church technology help</h3>

      <input
        aria-hidden="true"
        className="contact-form__honeypot"
        name="_honey"
        tabIndex={-1}
        type="text"
      />
      <input
        name="_subject"
        type="hidden"
        value="New True Tones Tech website inquiry"
      />
      <input name="_template" type="hidden" value="table" />
      <input
        name="_blacklist"
        type="hidden"
        value="casino, cryptocurrency investment, search engine optimization offer"
      />

      <div className="contact-form__fields">
        <label>
          <span>Your name *</span>
          <input
            autoComplete="name"
            name="Name"
            placeholder="First and last name"
            required
            type="text"
          />
        </label>

        <label>
          <span>Church or organization *</span>
          <input
            autoComplete="organization"
            name="Church or organization"
            placeholder="Church name"
            required
            type="text"
          />
        </label>

        <label>
          <span>Email *</span>
          <input
            autoComplete="email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>

        <label>
          <span>Phone / text</span>
          <input
            autoComplete="tel"
            inputMode="tel"
            name="Phone"
            placeholder="Best number to reach you"
            type="tel"
          />
        </label>

        <label>
          <span>City and state</span>
          <input
            autoComplete="address-level2"
            name="Location"
            placeholder="City, State"
            type="text"
          />
        </label>

        <label>
          <span>Website or Facebook link</span>
          <input type="text" inputMode="url" name="Church link" placeholder="Optional" />
        </label>

        <label className="contact-form__full">
          <span>What can we help with? *</span>
          <select defaultValue="" name="Service needed" required>
            <option disabled value="">
              Choose a service
            </option>
            {services.map(service => <option key={service}>{service}</option>)}
          </select>
        </label>

        <label className="contact-form__full">
          <span>How can I help? *</span>
          <textarea
            name="Message"
            placeholder="What takes the most time each week? What would you like to improve?"
            required
            rows={4}
          />
        </label>

        <label className="contact-form__consent contact-form__full">
          <input name="Permission to contact" required type="checkbox" value="Yes" />
          <span>
            You may contact me about this request by email, phone, or text.
          </span>
        </label>
      </div>

      <div className="contact-form__footer">
        <button className="button" disabled={sending} type="submit">
          {sending ? "Sending request…" : "Send request"}
          <span aria-hidden="true">↗</span>
        </button>

        <p
          aria-live="polite"
          className={`contact-form__status contact-form__status--${status}`}
          role="status"
        >
          {status === "success" &&
            "Thank you—your request was sent. Bronsen will be in touch soon."}
          {(status === "error" || status === "delayed") && (
            <>
              {status === "delayed"
                ? "We’re still waiting for confirmation."
                : "We couldn’t confirm delivery."}{" "}
              <button
                type="button"
                className="contact-form__draft"
                onClick={(event) => {
                  const form = event.currentTarget.form;
                  if (form) window.location.href = inquiryEmail(contactEmail, new FormData(form));
                }}
              >
                Open an email draft with your details
              </button>{" "}
              and send it to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>, or
              call <a href="tel:+12072175724">(207) 217-5724</a>.
            </>
          )}
          {(status === "idle" || status === "submitting") &&
            "Your information will only be used to respond to this request."}
        </p>
      </div>
    </form>
  );
}
