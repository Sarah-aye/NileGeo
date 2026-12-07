import { useState, useActionState, useEffect } from "react";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

const initialServerState = {
  success: false,
  message: "",
  error: "",
};

export default function useSubmitContactForm(serverAction) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const validate = (formValues) => {
    const newErrors = {};

    if (!formValues.firstName?.trim()) {
      newErrors.firstName = "Last Name is required.";
    }

    if (!formValues.lastName?.trim()) {
      newErrors.lastName = "Last Name is required.";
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

  // Wrapper passed to useActionState: validates on client, then calls Server Action
  const clientAction = async (prevState, formData) => {
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Return a valid state object so `state` never becomes undefined
      return { success: false, message: "", error: "" };
    }

    setErrors({});
    return await serverAction(prevState, formData);
  };

  const [state, formAction, isPending] = useActionState(
    clientAction,
    initialServerState,
  );

  // Clear controlled inputs after a successful server submission
  useEffect(() => {
    if (state?.success) {
      setValues(initialValues);
    }
  }, [state]);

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

  return {
    values,
    errors,
    state,
    formAction,
    isPending,
    handleChange,
  };
}
