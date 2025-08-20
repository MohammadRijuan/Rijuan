import React, { useRef } from "react";
import emailjs from "emailjs-com";

const ContactForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(
        () => {
          alert("✅ Email sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Error sending email. Check console for details.");
          console.error("EmailJS Error:", error.text);
        }
      );
  };

  return (
    <div>
      <h1 className="text-3xl text-green-400 font-bold mt-8 mb-6 text-center">
        ___Contact Me___
      </h1>
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-12 p-6">

        {/* Left side - GIF */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="./email.gif"
            alt="email gif"
            className="w-80 h-80 object-contain drop-shadow-lg"
          />
        </div>

        {/* Right side - Form */}
        <div className="md:w-1/2 w-full bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">

          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4 font-semibold">
            <input type="hidden" name="email" value="mohammadrijuan2529@gmail.com" />

            <label>Name</label>
            <input
              className="border p-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              type="text"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label>Email</label>
            <input
              className="border p-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label>Message</label>
            <textarea
              className="border p-2 rounded-lg h-28 resize-none focus:ring-2 focus:ring-green-400 outline-none"
              name="message"
              placeholder="Write your message..."
              required
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-blue-500 text-white py-2 rounded-lg mt-2 shadow-md hover:scale-105 transform transition"
            >
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;