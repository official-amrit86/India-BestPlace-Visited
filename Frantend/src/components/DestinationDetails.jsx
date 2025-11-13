import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { destinations as staticDestinations } from "../data";

export default function DestinationDetails() {
  const { id } = useParams(); // URL se id
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Backend se fetch karo
    fetch(`http://localhost:5000/api/destinations/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Destination not found");
        return res.json();
      })
      .then((data) => {
        // Backend se aaya object me MongoDB ka _id hota hai
        setDestination({ ...data, id: data._id });
      })
      .catch(() => {
        // Agar backend me nahi mila, toh static destinations me search karo
        const staticPlace = staticDestinations.find(
          (d) => d.id.toString() === id.toString()
        );
        setDestination(staticPlace || null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <p className="p-10 text-center text-gray-600">Loading destination...</p>
    );

  if (!destination)
    return (
      <p className="p-10 text-center text-red-500 text-xl font-semibold">
        Destination not found ❌
      </p>
    );

  return (
    <section className="p-20 mx-auto w-full relative">
      {/* Media */}
      {/* Media Section */}
      <div className="mt-10 flex justify-center">
        <div className="relative w-full max-w-[98%] h-[400px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl">
          {destination.video ? (
            <video
              src={destination.video}
              autoPlay
              loop
              muted
              controls
              className="w-full h-full object-cover rounded-3xl hover:scale-[1.02] transition-transform duration-700 ease-in-out"
            />
          ) : (
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover rounded-3xl hover:scale-[1.03] transition-transform duration-700 ease-in-out"
            />
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

          {/* Title */}
          <h2 className="absolute bottom-6 left-6 text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-lg">
            {destination.name}
          </h2>
        </div>
      </div>

      {/* Details Section */}
      <div className="mt-10 space-y-8">
        {/* About */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-500">
          <h3 className="text-2xl font-bold text-indigo-600 hover:text-pink-500 transition">
            About
          </h3>
          <p className="mt-3 text-gray-700 leading-relaxed">
            {destination.details}
          </p>
        </div>

        {/* Travel */}
        <div className="bg-gradient-to-r from-indigo-100 via-pink-100 to-purple-100 rounded-2xl shadow-lg p-6 hover:scale-[1.02] transition duration-500">
          <a href="https://www.google.com/maps/@30.704354,76.6984421,15z?entry=ttu&g_ep=EgoyMDI1MDkxNC4wIKXMDSoASAFQAw%3D%3D">
            <h3 className="text-2xl font-bold text-indigo-700 hover:text-purple-600 transition">
              How to Reach{" "}
              <a href="https://www.irctc.com/internet-ticketing.php#">🚆</a>
            </h3>
          </a>
          <p className="mt-3 text-gray-800">{destination.travel}</p>
        </div>

        {/* Beneficiary */}
        <div className="bg-white/90 backdrop-blur-lg border border-indigo-100 rounded-2xl shadow-lg p-6 hover:-translate-y-1 transition duration-500">
          <h3 className="text-2xl font-bold text-pink-600 hover:text-indigo-600 transition">
            Beneficiary Impact 💡
          </h3>
          <p className="mt-3 text-gray-800">{destination.beneficiary}</p>
        </div>
      </div>

      {/* Back Link */}
      <div className="mt-10 text-center">
        <Link
          to="/destinations"
          className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-pink-500 text-white font-semibold shadow-lg hover:shadow-pink-400/50 hover:scale-110 transition duration-500"
        >
          ← Back to Destinations
        </Link>
      </div>
    </section>
  );
}
