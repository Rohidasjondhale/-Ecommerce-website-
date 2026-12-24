
import React, { useState } from "react";
import supabase from "../supabase";

function ContactUs() {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(event) {
    const name = event.target.name;
    const value = event.target.value;

    setContact(function (previousContact) {
      return {
        ...previousContact,
        [name]: value
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("contacts")
        .insert([contact]);

      if (error) {
        throw error;
      }

      setMessage("Your contact details submitted successfully!");

      setContact({
        name: "",
        email: "",
        phone: ""
      });

    } catch (error) {
      setMessage("Something went wrong: " + error.message);
    }

    setIsLoading(false);
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="card p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4">Contact Us</h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Name</label>

            <input
              type="text"
              className="form-control"
              name="name"
              value={contact.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email ID</label>

            <input
              type="email"
              className="form-control"
              name="email"
              value={contact.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>

            <input
              type="tel"
              className="form-control"
              name="phone"
              value={contact.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>

        </form>

        {message && (
          <p className="text-center mt-3">{message}</p>
        )}

      </div>
    </div>
  );
}

export default ContactUs;
