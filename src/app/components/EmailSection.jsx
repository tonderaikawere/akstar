"use client";
import React, { useState } from "react";
import Image from "next/image";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const subject = e.target.subject.value;
    const message = e.target.message.value;

    const toEmail = "tondekawere@gmail.com";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${encodeURIComponent(
      toEmail
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setEmailSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="mt-14 grid py-16 gap-1 relative"
    >
      <h2 className="text-center text-3xl sm:text-4xl font-bold text-black mt-2 mb-5">
        Get In Touch
      </h2>
      <p className="text-center text-black/60 max-w-2xl mx-auto">
        For reservations and enquiries, send a message and we’ll get back to you.
      </p>
      <div className="grid md:grid-cols-2 lg:gap-10 mt-10 xl:gap-20 gap-6 relative">
        <div>
          {emailSubmitted ? (
            <div className="rounded-2xl bg-white/70 ring-1 ring-black/5 shadow-lg shadow-black/10 p-6">
              <p className="text-emerald-700 text-sm font-semibold tracking-wide">
                Email ready to send.
              </p>
              <p className="text-black/60 text-sm mt-2">
                Your mail app should open with the message pre-filled.
              </p>
            </div>
          ) : (
            <form className="flex flex-col rounded-2xl bg-white/70 ring-1 ring-black/5 shadow-lg shadow-black/10 p-6" onSubmit={handleSubmit}>
              <div className="mb-6">
                <input
                  name="name"
                  type="name"
                  id="name"
                  required
                  className="bg-white/80 ring-1 ring-black/10 placeholder-black/40 text-sm block w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
                  placeholder="Name"
                />
              </div>
              <div className="mb-6">
                <input
                  name="email"
                  type="email"
                  id="email"
                  required
                  className="bg-white/80 ring-1 ring-black/10 placeholder-black/40 text-sm block w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
                  placeholder="Email"
                />
              </div>
              <div className="mb-6">
                <input
                  name="subject"
                  type="text"
                  id="subject"
                  required
                  className="bg-white/80 ring-1 ring-black/10 placeholder-black/40 text-sm block w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
                  placeholder="Subject"
                />
              </div>
              <div className="mb-6">
                <textarea
                  name="message"
                  id="message"
                  className="bg-white/80 ring-1 ring-black/10 placeholder-black/40 text-sm block w-full p-3 rounded-xl min-h-[140px] focus:outline-none focus:ring-2 focus:ring-red-400"
                  placeholder="Write your message"
                />
              </div>
              <button
                type="submit"
                className="bg-black hover:bg-black/90 text-white font-semibold py-3 px-6 rounded-full w-fit tracking-wide transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
        <div>
          <Image
            src="/images/about_img_1.jpg"
            width={600}
            alt="images"
            height={800}
            className="rounded-2xl w-full object-cover h-[260px] sm:h-[320px] xl:h-[360px] shadow-lg shadow-black/10 ring-1 ring-black/5"
          />
          <div className="mt-6 rounded-2xl bg-white/70 ring-1 ring-black/5 shadow-lg shadow-black/10 p-6">
            <p className="text-xs font-semibold tracking-[0.25em] text-red-700">
              LOCATION
            </p>
            <p className="mt-2 text-black/70">Bulawayo, Zimbabwe</p>
            <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-red-700">
              EMAIL
            </p>
            <a href="mailto:tondekawere@gmail.com" className="mt-2 inline-block text-black font-semibold hover:text-red-600 transition-colors">
              tondekawere@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;
