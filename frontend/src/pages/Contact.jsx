import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  Send,
  Zap,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../services/api";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      await api.post("/contact", form);
      setForm(INITIAL_FORM);
      setFeedback({
        type: "success",
        message: "Thanks for reaching out. Your message has been received.",
      });
    } catch (error) {
      const responseMessage = error.response?.data;
      setFeedback({
        type: "error",
        message:
          (typeof responseMessage === "string" && responseMessage) ||
          responseMessage?.message ||
          "We couldn't send your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cf-contact">
      <Header />

      <main className="cf-contact-main">
        <section className="cf-contact-intro">
          <span className="cf-contact-tag">
            <Zap size={15} /> CONTACT CLOUDFORGE AI
          </span>
          <h1>How can we help?</h1>
          <p>
            Send our team a message about CloudForge AI, workflow automation,
            or anything else you need help with.
          </p>
        </section>

        <section className="cf-contact-card" aria-labelledby="contact-form-title">
          <div className="cf-contact-card-heading">
            <div className="cf-contact-icon">
              <MessageSquare size={22} />
            </div>
            <div>
              <h2 id="contact-form-title">Send us a message</h2>
              <p>Fill in the form and we’ll get back to you.</p>
            </div>
          </div>

          {feedback && (
            <div
              className={`cf-contact-feedback ${feedback.type}`}
              role={feedback.type === "error" ? "alert" : "status"}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 size={19} />
              ) : (
                <AlertCircle size={19} />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="cf-contact-fields">
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={150}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label className="cf-contact-full">
                Subject
                <input
                  type="text"
                  name="subject"
                  maxLength={150}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What can we help with?"
                  required
                />
              </label>

              <label className="cf-contact-full">
                Message
                <textarea
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us a little more..."
                  required
                />
              </label>
            </div>

            <button
              className="cf-contact-submit"
              type="submit"
              disabled={submitting}
            >
              <Send size={17} />
              {submitting ? "Sending..." : "Send message"}
            </button>
          </form>
        </section>
      </main>

      <Footer />

      <style>{`
        .cf-contact {
          min-height: 100vh;
          color: #111827;
          background: #f8fafc;
        }

        .cf-contact-main {
          max-width: 1000px;
          margin: 0 auto;
          padding: 72px 24px 90px;
        }

        .cf-contact-intro {
          max-width: 680px;
          margin: 0 auto 34px;
          text-align: center;
        }

        .cf-contact-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #4f46e5;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .cf-contact-intro h1 {
          margin: 18px 0 12px;
          font-size: clamp(36px, 5vw, 52px);
          line-height: 1.1;
          letter-spacing: -1.8px;
        }

        .cf-contact-intro p {
          color: #64748b;
          font-size: 16px;
          line-height: 1.8;
        }

        .cf-contact-card {
          max-width: 760px;
          margin: auto;
          padding: 32px;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          background: #fff;
          box-shadow: 0 14px 40px rgba(15, 23, 42, .06);
        }

        .cf-contact-card-heading {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 26px;
        }

        .cf-contact-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          border-radius: 13px;
          color: #4f46e5;
          background: #eef2ff;
        }

        .cf-contact-card-heading h2 {
          font-size: 20px;
          font-weight: 750;
        }

        .cf-contact-card-heading p {
          margin-top: 4px;
          color: #64748b;
          font-size: 14px;
        }

        .cf-contact-feedback {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 22px;
          padding: 13px 15px;
          border-radius: 10px;
          font-size: 14px;
          line-height: 1.5;
        }

        .cf-contact-feedback svg {
          flex-shrink: 0;
        }

        .cf-contact-feedback.success {
          color: #047857;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
        }

        .cf-contact-feedback.error {
          color: #b91c1c;
          background: #fef2f2;
          border: 1px solid #fecaca;
        }

        .cf-contact-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .cf-contact-fields label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: #334155;
          font-size: 14px;
          font-weight: 650;
        }

        .cf-contact-full {
          grid-column: 1 / -1;
        }

        .cf-contact-fields input,
        .cf-contact-fields textarea {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid #dbe2ea;
          border-radius: 10px;
          outline: none;
          color: #0f172a;
          background: #fff;
          font: inherit;
          font-size: 14px;
          font-weight: 400;
          transition: border-color .2s, box-shadow .2s;
        }

        .cf-contact-fields textarea {
          min-height: 150px;
          resize: vertical;
        }

        .cf-contact-fields input::placeholder,
        .cf-contact-fields textarea::placeholder {
          color: #94a3b8;
        }

        .cf-contact-fields input:focus,
        .cf-contact-fields textarea:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, .14);
        }

        .cf-contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 24px;
          padding: 13px 20px;
          border: 0;
          border-radius: 10px;
          color: #fff;
          background: #4f46e5;
          font: inherit;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: background .2s, opacity .2s;
        }

        .cf-contact-submit:hover:not(:disabled) {
          background: #4338ca;
        }

        .cf-contact-submit:disabled {
          opacity: .65;
          cursor: wait;
        }

        .cf-contact-submit:focus-visible {
          outline: 3px solid rgba(99, 102, 241, .35);
          outline-offset: 3px;
        }

        @media (max-width: 600px) {
          .cf-contact-main {
            padding: 52px 16px 64px;
          }

          .cf-contact-card {
            padding: 22px 18px;
          }

          .cf-contact-fields {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .cf-contact-full {
            grid-column: auto;
          }

          .cf-contact-submit {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default Contact;
