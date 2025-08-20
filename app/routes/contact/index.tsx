import type { Route } from "./+types";
import { Form } from "react-router";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  const errors: Record<string, string> = {};

  if (!name) errors.name = "Name is required";
  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Invalid email format"
  };
  if (!subject) errors.subject = "Subject is required";
  if (!message) errors.message = "Message is required";

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const data = {
    name,
    email,
    subject,
    message,
  };
  return { message: "Form Submitted Successfully", data };
}

export default function ContactPage({ actionData }: Route.ComponentProps) {

const errors = actionData?.errors || {};

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-12 bg-black rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-[#d3a550] mb-10 text-center">
        Contact Me
      </h2>

      {actionData?.message ? (
        <p className="mb-6 p-4 bg-[#d3a550] text-black text-center rounded-lg border border-[#ebe7d0] shadow-md">
          {actionData.message}
        </p>
      ) : null}

      <Form method="post" className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[#ebe7d0]"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="w-full mt-1 px-4 py-2 border border-[#d3a550] rounded-lg bg-black text-[#ebe7d0] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#d3a550] transition"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#ebe7d0]"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full mt-1 px-4 py-2 border border-[#d3a550] rounded-lg bg-black text-[#ebe7d0] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#d3a550] transition"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-[#ebe7d0]"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="w-full mt-1 px-4 py-2 border border-[#d3a550] rounded-lg bg-black text-[#ebe7d0] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#d3a550] transition"
            placeholder="Message subject"
          />
          {errors.subject && (
            <p className="text-red-400 text-sm mt-1">
              {errors.subject}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-[#ebe7d0]"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="w-full mt-1 px-4 py-2 border border-[#d3a550] rounded-lg bg-black text-[#ebe7d0] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#d3a550] transition"
            placeholder="Type your message here..."
          />
          {errors.message && (
            <p className="text-red-400 text-sm mt-1">
              {errors.message}
            </p>
          )}
        </div>
        <button className="w-full bg-[#d3a550] text-black py-2 rounded-lg font-semibold hover:bg-[#ebe7d0] hover:text-black shadow-lg transition transform hover:scale-105">
          Send Message
        </button>
      </Form>
    </div>
  );
}
