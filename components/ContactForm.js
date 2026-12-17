"use client";

import { useState } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";

const emptyForm = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle", "success" or "error"

  // One handler for all inputs: the input's name tells us which field changed.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const validate = () => {
    const found = {};
    if (!form.name.trim()) found.name = "Please enter your name.";
    if (!form.email.trim()) found.email = "Please enter your email.";
    else if (!emailPattern.test(form.email)) found.email = "Please enter a valid email address.";
    if (!form.message.trim()) found.message = "Please write a message.";
    return found;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("error");
      return;
    }
    // There is no backend yet, so a valid form only shows the success message.
    setStatus("success");
    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 border-2 border-ink bg-card p-6 shadow-[8px_8px_0_var(--accent)] sm:p-8"
    >
      <FormField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
      <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
      <FormField label="Message" name="message" multiline value={form.message} onChange={handleChange} error={errors.message} />

      <Button type="submit">Send message</Button>

      {status === "success" && (
        <p role="status" className="animate-punch bg-accent px-4 py-3 font-bold text-black">
          Thank you! Your message has been submitted.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="animate-punch border-2 border-red-600 px-4 py-3 font-bold text-red-600 dark:text-red-400">
          Please fix the errors above and try again.
        </p>
      )}
    </form>
  );
}
