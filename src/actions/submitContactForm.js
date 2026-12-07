"use server";

// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);
// const recieverEmail = process.env.CONTACT_RESEND_EMAIL;

// escapes html/script injection in emails
// function escapeHtml(str) {
//   return str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/, "&quot;");
// }

export async function submitContactForm(prevState, formData) {
  if (formData.get("company website")) {
    return { success: true, message: "Thank you! your message has been sent." };
  }

  const firstName = formData.get("firstName")?.trim();
  const lastName = formData.get("lastName")?.trim();
  const email = formData.get("email")?.trim();
  const message = formData.get("message")?.trim();

  // 2. Server-side validation
  if (!firstName || !lastName || !email || !message) {
    return { success: false, error: "Please fill out all required fields." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  // const safeFirstName = escapeHtml(firstName);
  // const safeLastName = escapeHtml(lastName);
  // const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

  // send notification to the team and replay to customer email in parallel

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        subject: `New Inquiry from ${firstName} ${lastName}`,
        from_name: "NileGeo Website",
        firstName,
        lastName,
        email,
        message,
      }),
    });

    const result = await response.json();
    if (!result.success) throw new Error(result.message);

    return {
      success: true,
      message: "Thank you! Your message has been sent.",
    };
  } catch (err) {
    console.error("Form error:", err);
    return {
      success: false,
      error: "Failed to send message. Please try again later.",
    };
  }
}
