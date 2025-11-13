import React, { useState } from "react";
import axios from "axios";

export default function AdminAddDestination() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    video: "",
    details: "",
    travel: "",
    beneficiary: "",
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/destinations",
        formData
      );
      setMessage("✅ Destination added successfully!");
      setFormData({
        name: "",
        image: "",
        video: "",
        details: "",
        travel: "",
        beneficiary: "",
      });
      console.log("Saved:", response.data);
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add destination.");
    }
  };

  return (
    <section className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        🏞️ Add New Destination
      </h2>

      {message && (
        <p
          className={`text-center mb-4 ${
            message.includes("✅") ? "text-green-600" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Destination Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
          required
        />

        {/* Image */}
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
        />

        {/* Video */}
        <input
          type="text"
          name="video"
          placeholder="Video URL"
          value={formData.video}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
        />

        {/* Details */}
        <textarea
          name="details"
          placeholder="Description / Details"
          value={formData.details}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
          rows="3"
          required
        ></textarea>

        {/* Travel Info */}
        <input
          type="text"
          name="travel"
          placeholder="How to travel (e.g., nearest airport, train)"
          value={formData.travel}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
        />

        {/* Beneficiary */}
        <input
          type="text"
          name="beneficiary"
          placeholder="Who benefits (e.g., local artisans, villagers)"
          value={formData.beneficiary}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-all"
        >
          ➕ Add Destination
        </button>
      </form>
    </section>
  );
}
