"use client";
import { useEffect, useState, type FormEvent } from "react";
import axios, { isAxiosError } from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

type Status = "idle" | "sending" | "sent" | "error";

function ContactModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    AOS.init();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");

    try {
      await axios.post("/api/contact", Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus("sent");
    } catch (err) {
      if (isAxiosError<{ error?: string }>(err) && err.response) {
        setError(
          err.response.data?.error ?? "Something went wrong. Please try again.",
        );
      } else {
        setError(
          "Something went wrong. Please try again or email me directly.",
        );
      }
      setStatus("error");
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex h-screen w-screen items-center bg-black/50"
        onClick={() => onClose()}
      >
        <div
          className="flex mx-auto w-1/2 h-content bg-card-strong justify-left items-top rounded-md"
          data-aos="zoom-in-up"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <div className="w-1/2 h-50 flex-col p-4">
            <h1 className="text-2xl font-bold text-green">
              Let&apos;s connect!
            </h1>
            <p className="text-sm text-muted-foreground">
              Have a project in mind? Let&apos;s get in touch.
            </p>
          </div>
          <form
            method="post"
            onSubmit={handleSubmit}
            className="flex w-1/2 flex-col gap-3 p-4 "
          >
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="bg-background rounded-sm"
              required
            />
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="bg-background rounded-sm"
              required
            />
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              className="bg-background rounded-sm"
              required
            />
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              className="bg-background h-40 rounded-sm"
              required
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-green text-background px-4 py-2 rounded-sm disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send"}
            </button>
            {status === "sent" && (
              <p role="status" className="text-sm text-green">
                Thanks! Your message was sent.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-sm text-red-500">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default ContactModal;
