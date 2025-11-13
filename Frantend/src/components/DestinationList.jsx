import { useState, useEffect } from "react";
import axios from "axios";
import { destinations as staticDestinations } from "../data";
import DestinationCard from "./DestinationCard";

export default function DestinationList() {
  const [apiDestinations, setApiDestinations] = useState([]);

  // ✅ Fetch from backend API
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/destinations"
        );
        setApiDestinations(response.data);
      } catch (error) {
        console.error("API fetch failed:", error.message);
      }
    };
    fetchDestinations();
  }, []);

  // ✅ Merge static + API data
  const allDestinations = [...staticDestinations, ...apiDestinations];

  return (
    <section className="w-full pt-2">
      <h1 className="text-4xl font-bold text-center mb-10 text-indigo-700">
        🌏 Explore Destinations
      </h1>

      {/* 🧭 Grid */}
      <div className="container mx-auto px-5 md:px-10">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {allDestinations.length > 0 ? (
            allDestinations.map((place) => (
              <DestinationCard key={place._id || place.id} place={place} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No destinations found 😕
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
