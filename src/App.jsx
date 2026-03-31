import React, { useState } from "react";

export default function LandingPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      };

      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      await response.json();

      setSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: ""
      });
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setError("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black text-white font-sans">

      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <img src="/src/assets/logo.png" alt="logo" className="h-10" />
        </div>

        <ul className="flex gap-8 text-gray-300">
          <li>Our services</li>
          <li>Industries</li>
          <li>About us</li>
          <li>Our People</li>
          <li>Pricing</li>
          <li>Career</li>
        </ul>
      </nav>
      <section className="text-center py-24 px-6">
        <h1 className="text-6xl font-serif leading-tight">
          LAUNCH YOUR AGENCY <br />
          WITH <span className="underline decoration-wavy">UIUX DESIGN</span>
        </h1>

        <div className="mt-16 max-w-6xl mx-auto border border-gray-700 rounded-xl p-4 bg-[#0b0b0b]">
  <div className="relative flex h-[500px] w-full flex-row items-center justify-center overflow-hidden">

    {/* Top fade */}
    <div className="pointer-events-none absolute top-0 z-10 w-full h-20 bg-gradient-to-b from-[#0b0b0b] to-transparent" />
    {/* Bottom fade */}
    <div className="pointer-events-none absolute bottom-0 z-10 w-full h-20 bg-gradient-to-t from-[#0b0b0b] to-transparent" />

    {/* Column 1 */}
    <div className="h-[500px] overflow-hidden relative">
      <div className="flex flex-col gap-4 animate-scrollUp">
        <img src="/src/assets/portfolio img/Home page 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/About us 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Courses 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Department parts 1.png" className="rounded-lg object-cover w-[300px]" />
        {/* Duplicate */}
        <img src="/src/assets/portfolio img/Home page 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/About us 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Courses 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Department parts 1.png" className="rounded-lg object-cover w-[300px]" />
      </div>
    </div>

    {/* Column 2 */}
    <div className="h-[500px] overflow-hidden relative">
      <div className="flex flex-col gap-4 animate-scrollUp">
        <img src="/src/assets/portfolio img/Adborn solution (Home Page) 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home Page 1 (2).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 1 (1).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 2.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Frame 72.png" className="rounded-lg object-cover w-[300px]" />
        {/* Duplicate */}
        <img src="/src/assets/portfolio img/Adborn solution (Home Page) 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home Page 1 (2).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 1 (1).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 2.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Frame 72.png" className="rounded-lg object-cover w-[300px]" />
      </div>
    </div>

    {/* Column 3 */}
    <div className="h-[500px] overflow-hidden relative">
      <div className="flex flex-col gap-4 animate-scrollUp">
        <img src="/src/assets/portfolio img/Home page 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/About us 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Courses 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Department parts 1.png" className="rounded-lg object-cover w-[300px]" />
        {/* Duplicate */}
        <img src="/src/assets/portfolio img/Home page 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/About us 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Courses 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Department parts 1.png" className="rounded-lg object-cover w-[300px]" />
      </div>
    </div>

    {/* Column 4 */}
    <div className="h-[500px] overflow-hidden relative">
      <div className="flex flex-col gap-4 animate-scrollUp">
        <img src="/src/assets/portfolio img/Adborn solution (Home Page) 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home Page 1 (2).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 1 (1).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 2.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Frame 72.png" className="rounded-lg object-cover w-[300px]" />
        {/* Duplicate */}
        <img src="/src/assets/portfolio img/Adborn solution (Home Page) 1.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home Page 1 (2).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 1 (1).png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Home page 2.png" className="rounded-lg object-cover w-[300px]" />
        <img src="/src/assets/portfolio img/Frame 72.png" className="rounded-lg object-cover w-[300px]" />
      </div>
    </div>

  </div>
</div>
      </section>

      <section className="px-10 py-20">
        <h2 className="text-center text-4xl font-semibold mb-12">
          Core Features All Your Website Need
        </h2>

        <div className="mt-12 flex justify-center">
          <img src="/src/assets/Frame 75.png" className="rounded-xl"/>
        </div>
      </section>

      <section className="px-10 py-20">
        <h2 className="text-center text-3xl font-semibold mb-10">
          Start building with Company With fully functional websites
        </h2>

        <div className="mt-12 flex justify-center">
          <img src="/src/assets/Frame 100.png" className="rounded-xl"/>
        </div>
      </section>

      <section className="px-10 py-20">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-5xl font-bold">
            All the tools <br /> you need.
          </h1>

          <img src="/src/assets/thumb 1.png" className="rounded-xl w-[350px]" />
        </div>
      </section>

      <section className="px-10 py-20 text-center">
        <h2 className="text-4xl font-bold mb-12">
          Top-Notch Features Included
        </h2>

        <div className="mt-12 flex justify-center">
          <img src="/src/assets/Frame 101.png" className="rounded-xl"/>
        </div>
      </section>

      <section className="px-10 py-24 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Let’s Build a Creative Website Today!
          </h2>

          <button className="mt-4 bg-blue-600 px-6 py-3 rounded-lg">
            Get Now →
          </button>

          <p className="text-gray-400 mt-6 max-w-md">
            Are you ready to elevate your marketing to the next level?
          </p>
        </div>

        <div className="bg-gray-900 p-8 rounded-xl">

          <h3 className="text-xl font-semibold mb-4">
            Book a Call With Us
          </h3>

          {success && (
            <div className="mb-4 p-3 bg-green-900 text-green-200 rounded">
              Form submitted successfully!
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-900 text-red-200 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              className="w-full p-2 mb-3 bg-gray-800 rounded"
              required
            />

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="w-full p-2 mb-3 bg-gray-800 rounded"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-2 mb-3 bg-gray-800 rounded"
              required
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full p-2 mb-3 bg-gray-800 rounded"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows="3"
              className="w-full p-2 mb-3 bg-gray-800 rounded"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 py-2 rounded disabled:bg-gray-500"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

          </form>

        </div>
      </section>

      <footer className="border-t border-gray-800 px-10 py-10 grid md:grid-cols-3 text-gray-400">

        <div>
          <h2 className="text-blue-400 text-lg font-bold mb-2">
            Adborn
          </h2>
          <p>Build beautiful websites.</p>
        </div>

        <div>
          <h3 className="text-white mb-2">Services</h3>
          <p>Marketing</p>
          <p>SEO</p>
          <p>Web Design</p>
        </div>

        <div>
          <h3 className="text-white mb-2">Contact</h3>
          <p>contact@adborn.com</p>
          <p>+91 9876543210</p>
        </div>

      </footer>

    </div>
  );
}