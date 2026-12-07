import { useState } from "react";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
  company_website: "", // Hidden honeypot field
};

export default function useSubmitContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState({
    success: false,
    message: "",
    error: "",
  });

  // Validate required fields & email format
  const validate = (formValues) => {
    const newErrors = {};

    if (!formValues.firstName?.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!formValues.lastName?.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!formValues.email?.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formValues.message?.trim()) {
      newErrors.message = "Message is required.";
    }

    return newErrors;
  };

  // Update input state and clear field errors on type
  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validate and submit directly to Web3Forms from the browser
  const submitContactForm = async (e) => {
    e.preventDefault();
    setStatus({ success: false, message: "", error: "" });

    // Silently ignore automated spam bots that fill the hidden field
    if (values.company_website) {
      setStatus({
        success: true,
        message: "Thank you! Your message has been sent.",
        error: "",
      });
      setValues(initialValues);
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsPending(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `New Inquiry from ${values.firstName.trim()} ${values.lastName.trim()}`,
          from_name: "NileGeo Website",
          name: `${values.firstName.trim()} ${values.lastName.trim()}`,
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      setStatus({
        success: true,
        message: "Thank you! Your message has been sent.",
        error: "",
      });
      setValues(initialValues);
    } catch (err) {
      console.error("Form error:", err);
      setStatus({
        success: false,
        message: "",
        error: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsPending(false);
    }
  };

  return {
    values,
    errors,
    isPending,
    status,
    handleChange,
    submitContactForm,
  };
}
