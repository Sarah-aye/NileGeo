"use client";

// import { useActionState } from "react";
// import useSubmitContactForm from "@/hooks/submitContactForm";
import useSubmitContactForm from "@/hooks/useSubmitContactForm";
// import { submitContactForm } from "@/actions/submitContactForm";

// const initialState = { success: false, message: "", error: "" };
export default function ContactForm() {
  // const [state, formAction, isPending] = useActionState(
  //   submitContactForm,
  //   initialState,
  // );

  const { values, errors, isPending, status, handleChange, submitContactForm } =
    useSubmitContactForm();

  return (
    <div className="w-full h-auto p-10 bg-emerald-500/70 rounded-md">
      <form
        onSubmit={submitContactForm}
        noValidate
        className="flex flex-col gap-4 w-full max-w-xl mx-auto "
      >
        <div className="flex w-full gap-4 ">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="firstName"
              className="inline-block text-gray-800 text-sm font-sans font-medium px-2"
            >
              First Name
              <span className="text-red-600 ms-1" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="firstName"
              name="firstName"
              required
              type="text"
              value={values.firstName}
              onChange={handleChange}
              className="w-full border border-white rounded-full bg-emerald-900 p-2 text-white font-sans text-xl"
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="lastName"
              className="inline-block text-gray-800 text-sm font-sans font-medium px-2"
            >
              Last Name
              <span className="text-red-600 ms-1" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="lastName"
              name="lastName"
              required
              type="text"
              value={values.lastName}
              onChange={handleChange}
              className="w-full border border-white rounded-full bg-emerald-900 p-2 text-white font-sans text-xl"
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name}</p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="inline-block text-gray-800 text-sm font-sans font-medium px-2"
          >
            Email
            <span className="text-red-600 ms-1" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            value={values.email}
            onChange={handleChange}
            className="w-full border border-white rounded-full bg-emerald-900 p-2 text-white font-sans text-xl"
          />
          {errors.name && (
            <p className="text-sm text-red-600 mt-1">{errors.name}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="inline-block text-gray-800 text-sm font-sans font-medium px-2"
          >
            Tell us how we can help.
            <span className="text-red-600 ms-1" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={values.message}
            onChange={handleChange}
            className="w-full border border-white rounded-md bg-emerald-900 p-2 text-white font-sans text-xl"
          />
          {errors.name && (
            <p className="text-sm text-red-600 mt-1">{errors.name}</p>
          )}
        </div>

        {/* Status Feedback */}
        {status.error && (
          <p className="text-sm text-red-600 font-medium">{state.error}</p>
        )}
        {status.success && (
          <p className="text-sm text-emerald-600 font-medium">
            {state.message}
          </p>
        )}

        <div className="flex  gap-4">
          <input type="checkbox" className="accent-emerald-100" />
          <p className="text-gray-800 text-sm font-sans">
            Yes, remember me in your news article update.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full border border-white rounded-full bg-emerald-900 p-2 text-white font-sans text-md disabled:opacity-50 transition-colors hover:cursor-pointer"
        >
          {isPending ? "Sending..." : "Submit Message"}
        </button>
      </form>
    </div>
  );
}
