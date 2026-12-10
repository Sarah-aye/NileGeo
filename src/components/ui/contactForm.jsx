"use client";

import useSubmitContactForm from "@/hooks/useSubmitContactForm.js";

export default function ContactForm() {
  const { values, errors, isPending, status, handleChange, submitContactForm } =
    useSubmitContactForm();

  return (
    <div className="w-full h-auto p-6 sm:p-10 bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 border border-emerald-500/20 shadow-xl rounded-md">
      <form
        onSubmit={submitContactForm}
        noValidate
        className="flex flex-col gap-4 sm:gap-5 w-full max-w-xl mx-auto"
      >
        {/* Hidden Honeypot Anti-Spam Field */}
        <input
          type="text"
          name="company_website"
          value={values.company_website ?? ""}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="flex flex-col sm:flex-row w-full gap-4">
          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="firstName"
              className="inline-block text-slate-200 text-xs sm:text-sm font-sans font-medium px-2"
            >
              First Name
              <span className="text-red-400 ms-1" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="firstName"
              name="firstName"
              required
              type="text"
              value={values.firstName ?? ""}
              onChange={handleChange}
              className="w-full border border-emerald-500/40 focus:border-emerald-400 focus:outline-none rounded-full bg-white/10 px-4 py-2 sm:py-2.5 text-white font-sans text-base sm:text-lg"
            />
            {errors?.firstName && (
              <p className="text-xs sm:text-sm text-red-400 mt-1 px-2">
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="lastName"
              className="inline-block text-slate-200 text-xs sm:text-sm font-sans font-medium px-2"
            >
              Last Name
              <span className="text-red-400 ms-1" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="lastName"
              name="lastName"
              required
              type="text"
              value={values.lastName ?? ""}
              onChange={handleChange}
              className="w-full border border-emerald-500/40 focus:border-emerald-400 focus:outline-none rounded-full bg-white/10 px-4 py-2 sm:py-2.5 text-white font-sans text-base sm:text-lg"
            />
            {errors?.lastName && (
              <p className="text-xs sm:text-sm text-red-400 mt-1 px-2">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="inline-block text-slate-200 text-xs sm:text-sm font-sans font-medium px-2"
          >
            Email
            <span className="text-red-400 ms-1" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            value={values.email ?? ""}
            onChange={handleChange}
            className="w-full border border-emerald-500/40 focus:border-emerald-400 focus:outline-none rounded-full bg-white/10 px-4 py-2 sm:py-2.5 text-white font-sans text-base sm:text-lg"
          />
          {errors?.email && (
            <p className="text-xs sm:text-sm text-red-400 mt-1 px-2">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="inline-block text-slate-200 text-xs sm:text-sm font-sans font-medium px-2"
          >
            Tell us how we can help.
            <span className="text-red-400 ms-1" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={values.message ?? ""}
            onChange={handleChange}
            className="w-full border border-emerald-500/40 focus:border-emerald-400 focus:outline-none rounded-xl bg-white/10 p-3 sm:p-4 text-white font-sans text-base sm:text-lg"
          />
          {errors?.message && (
            <p className="text-xs sm:text-sm text-red-400 mt-1 px-2">
              {errors.message}
            </p>
          )}
        </div>

        {/* Status Feedback */}
        {status?.error && (
          <p className="text-xs sm:text-sm text-red-400 font-medium px-2">
            {status.error}
          </p>
        )}
        {status?.success && (
          <p className="text-xs sm:text-sm text-emerald-400 font-medium px-2">
            {status.message}
          </p>
        )}

        <div className="flex gap-3 sm:gap-4 items-start sm:items-center px-1">
          <input
            id="newsletter"
            name="newsletter"
            type="checkbox"
            checked={Boolean(values.newsletter)}
            onChange={handleChange}
            className="mt-1 sm:mt-0 accent-emerald-500 shrink-0"
          />
          <label
            htmlFor="newsletter"
            className="text-slate-200 text-xs sm:text-sm font-sans cursor-pointer leading-snug"
          >
            Yes, remember me in your news article update.
          </label>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full border border-emerald-400/50 rounded-full bg-white/10 hover:bg-emerald-400 py-2.5 sm:py-3 px-4 text-white font-sans font-semibold text-sm sm:text-base disabled:opacity-50 transition-colors cursor-pointer"
        >
          {isPending ? "Sending..." : "Submit Message"}
        </button>
      </form>
    </div>
  );
}
