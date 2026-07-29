"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/bronsendh@gmail.com";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    setStatus("submitting");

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
    }
  }

  return (
    <form
      className="contact-form"
      action="https://formsubmit.co/bronsendh@gmail.com"
      method="POST"
      onSubmit={handleSubmit}
    >
      <div className="contact-form__heading">
        <div>
          <p className="eyebrow">Request church technology help</p>
          <h3>Tell us what is getting in the way.</h3>
        </div>
        <p>
          Share what you are working through. Bronsen will follow up personally
          to understand the need and help identify a practical next step.
        </p>
      </div>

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
          <span>What can we help with? *</span>
          <select defaultValue="" name="Service needed" required>
            <option disabled value="">
              Choose a service
            </option>
            <option>Audio</option>
            <option>Video</option>
            <option>Livestreaming</option>
            <option>Networking</option>
            <option>Security</option>
            <option>Church website</option>
            <option>Several systems / not sure yet</option>
          </select>
        </label>

        <label className="contact-form__full">
          <span>What is happening? *</span>
          <textarea
            name="Message"
            placeholder="Tell us about the challenge, what equipment you have, and what a good outcome would look like."
            required
            rows={6}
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
        <button className="button" disabled={status === "submitting"} type="submit">
          {status === "submitting" ? "Sending request…" : "Send request"}
          <span aria-hidden="true">↗</span>
        </button>

        <p
          aria-live="polite"
          className={`contact-form__status contact-form__status--${status}`}
          role="status"
        >
          {status === "success" &&
            "Thank you—your request was sent. Bronsen will be in touch soon."}
          {status === "error" && (
            <>
              The form could not send right now. Please email{" "}
              <a href="mailto:bronsendh@gmail.com">bronsendh@gmail.com</a> or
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
