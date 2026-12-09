"use client";

import { useForm, ValidationError } from "@formspree/react";

const ContactForm = () => {
  const [state, handleSubmit] = useForm(
    process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "",
  );
  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-3xl p-6 mb-10">
      <h2 className="text-lg font-bold mb-1">Work With Me ✉️</h2>
      <p className="text-xs text-neutral-400 mb-4">
        For brand deals, partnerships, or inquiries.
      </p>

      {state.succeeded ? (
        <div className="py-8 text-center">
          <p className="text-sm text-emerald-500 font-semibold mb-1">
            Message sent successfully! ✨
          </p>
          <p className="text-xs text-neutral-400">
            Thanks for reaching out, I will be in touch soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs uppercase font-semibold text-neutral-400 mb-1"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              disabled={state.submitting}
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-pink-500 transition-colors disabled:opacity-50"
            />
            <ValidationError
              field="name"
              errors={state.errors}
              className="text-xs text-rose-500 mt-1 font-medium"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs uppercase font-semibold text-neutral-400 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              disabled={state.submitting}
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-pink-500 transition-colors disabled:opacity-50"
            />
            <ValidationError
              field="email"
              errors={state.errors}
              className="text-xs text-rose-500 mt-1 font-medium"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs uppercase font-semibold text-neutral-400 mb-1"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              disabled={state.submitting}
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:border-pink-500 transition-colors resize-none disabled:opacity-50"
            />
            <ValidationError
              field="message"
              errors={state.errors}
              className="text-xs text-rose-500 mt-1 font-medium"
            />
          </div>

          <ValidationError
            errors={state.errors}
            className="text-xs text-rose-500 text-center font-medium"
          />

          <button
            type="submit"
            disabled={state.submitting}
            className="w-full py-3 bg-neutral-100 text-neutral-950 font-semibold rounded-xl text-sm hover:bg-white transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {state.submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
