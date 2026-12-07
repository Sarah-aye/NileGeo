"use client";

// import useSubmitContactForm from "@/hooks/useSubmitContactForm";
import useSubmitContactForm from "@/hooks/useSubmitContactForm";

export default function ContactForm() {
  const { values, errors, isPending, status, handleChange, submitContactForm } =
    useSubmitContactForm();

  return (
    <form
      onSubmit={submitContactForm}
      noValidate
      className="w-full max-w-xl mx-auto flex flex-col gap-4"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <input
        type="text"
        name="company_website"
        value={values.company_website}
        onChange={handleChange}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-900 mb-1"
          >
            First Name
            <span className="text-red-600 ms-1" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={values.firstName}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none"
          />
          {errors.firstName && (
            <p className="text-sm text-red-600 mt-1">{errors.firstName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-gray-900 mb-1"
          >
            Last Name
            <span className="text-red-600 ms-1" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={values.lastName}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none"
          />
          {errors.lastName && (
            <p className="text-sm text-red-600 mt-1">{errors.lastName}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-900 mb-1"
        >
          Email
          <span className="text-red-600 ms-1" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none"
        />
        {errors.email && (
          <p className="text-sm text-red-600 mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-900 mb-1"
        >
          Message
          <span className="text-red-600 ms-1" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none"
        />
        {errors.message && (
          <p className="text-sm text-red-600 mt-1">{errors.message}</p>
        )}
      </div>

      {/* Submission Status Feedback */}
      {status.error && (
        <p className="text-sm text-red-600 font-medium">{status.error}</p>
      )}
      {status.success && (
        <p className="text-sm text-emerald-700 font-medium">{status.message}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-emerald-600 px-4 py-2.5 text-white font-medium hover:bg-emerald-700 disabled:opacity-50 transition-colors cursor-pointer"
      >
        {isPending ? "Sending..." : "Submit Message"}
      </button>
    </form>
  );
}
