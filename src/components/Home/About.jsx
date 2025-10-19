import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const About = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("https://backendonly.vercel.app/api/doctors/getDoctor");
        const data = await res.json();
        if (data.success) {
          setDoctors(data.doctors.slice(0, 4));
        }
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0fdf4] via-[#f5fdff] to-[#d8f3ff] text-gray-800 font-[Poppins]">
      
      {/* HERO SECTION */}
      <section className="text-center py-24 px-6 bg-gradient-to-r from-[#22c55e] via-[#3b82f6] to-[#0ea5e9] rounded-b-[4rem] shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <h1 className="relative text-6xl font-extrabold text-white drop-shadow-2xl mb-4 tracking-wide">
          Meet <span className="text-[#d1fae5]">HealthMate</span> 🩺
        </h1>
        <p className="relative max-w-2xl mx-auto text-lg text-white/90 font-medium">
          Sehat ka Smart Dost 💚 — AI ke zariye apki health reports ko samjhe, track kare, 
          aur aapko guide kare ek behtar zindagi ke liye.
        </p>
      </section>

      {/* VISION SECTION */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 py-24 px-8 items-center">
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-white/60 hover:shadow-[#22c55e]/30 transition-all">
          <h2 className="text-4xl font-bold text-[#15803d] mb-6">Our Vision 🌿</h2>
          <p className="text-gray-600 leading-relaxed mb-3">
            HealthMate ka goal hai ke har insaan apni sehat ko samajh sake bina medical background ke. 
            AI ke zariye, hum health reports ko easy aur samajhne laayak banate hain.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Gemini AI se powered system English aur Roman Urdu dono me 
            explain karta hai taake har user apni sehat ke bare me asaani se jaane.
          </p>
        </div>
        <img
          src="https://cdn.dribbble.com/userupload/7327112/file/original-6ac30db5b7e5c4c83a96f573735b309d.png?resize=1200x900"
          alt="AI Health Assistant"
          className="rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all duration-500"
        />
      </section>

      {/* CORE VALUES */}
      <section className="py-24 px-6 bg-gradient-to-r from-[#d1fae5] to-[#e0f2fe] relative">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14 text-[#15803d] drop-shadow-lg">
            Our Core Values 💚
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "🧠 Simplicity",
                color: "from-[#86efac] to-[#a5f3fc]",
                text: "Har medical term ko simple aur understandable banate hain — bina doctor bane sab kuch samajhiye."
              },
              {
                title: "🔒 Privacy First",
                color: "from-[#60a5fa] to-[#38bdf8]",
                text: "Aapka data bilkul safe aur encrypted hai. HealthMate aapki privacy ko sabse pehle rakhta hai."
              },
              {
                title: "💚 Compassion",
                color: "from-[#34d399] to-[#5eead4]",
                text: "Hum sirf AI nahi — insani empathy aur care ke sath technology la rahe hain."
              },
            ].map((val, i) => (
              <div
                key={i}
                className={`p-10 rounded-3xl bg-gradient-to-br ${val.color} text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all`}
              >
                <h3 className="text-2xl font-semibold mb-3">{val.title}</h3>
                <p className="text-white/90">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS SECTION */}
      <section className="max-w-7xl mx-auto py-24 px-8 text-center">
        <h2 className="text-4xl font-bold mb-12 text-[#15803d]">
          Our Medical Experts 👨‍⚕️👩‍⚕️
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {doctors.map((doc) => (
            <div
              key={doc._id}
              className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-[#3b82f6]/40 transition-all duration-300 border border-white/40"
            >
              <img
                src={doc.imageUrl}
                alt={doc.name}
                className="w-28 h-28 mx-auto rounded-full mb-4 border-4 border-[#3b82f6] object-cover"
              />
              <h3 className="text-lg font-bold text-[#0f766e]">{doc.name}</h3>
              <p className="text-[#15803d] mb-1">{doc.specialization}</p>
              <p className="text-gray-500 text-sm mb-3">{doc.hospitalName}</p>
              <button
                onClick={() => setSelectedDoctor(doc)}
                className="bg-gradient-to-r from-[#22c55e] to-[#3b82f6] text-white py-2 px-6 rounded-full text-sm font-medium shadow-md hover:opacity-90 transition"
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <Link
            to="/doctors"
            className="bg-gradient-to-r from-[#22c55e] to-[#3b82f6] text-white py-3 px-10 rounded-full font-semibold shadow-lg hover:opacity-90 active:scale-95 transition-all"
          >
            View All Doctors
          </Link>
        </div>
      </section>

      {/* DOCTOR DETAILS MODAL */}
      {selectedDoctor && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl max-w-lg w-full relative border border-white/60">
            <button
              className="absolute top-4 right-5 text-gray-500 hover:text-red-500 text-2xl"
              onClick={() => setSelectedDoctor(null)}
            >
              &times;
            </button>
            <div className="text-center">
              <img
                src={selectedDoctor.imageUrl}
                alt={selectedDoctor.name}
                className="w-28 h-28 mx-auto rounded-full border-4 border-[#22c55e] mb-4 object-cover"
              />
              <h2 className="text-2xl font-bold mb-1 text-[#0f766e]">
                {selectedDoctor.name}
              </h2>
              <p className="text-[#15803d] mb-3">{selectedDoctor.specialization}</p>
              <div className="text-gray-600 text-sm leading-relaxed text-left space-y-1">
                <p><strong>Qualification:</strong> {selectedDoctor.qualification}</p>
                <p><strong>Hospital:</strong> {selectedDoctor.hospitalName}</p>
                <p><strong>Address:</strong> {selectedDoctor.hospitalAddress}, {selectedDoctor.city}</p>
                <p><strong>Experience:</strong> {selectedDoctor.experience} years</p>
                <p><strong>Consultation Fee:</strong> Rs. {selectedDoctor.consultationFee}</p>
                <p><strong>Available Days:</strong> {selectedDoctor.availableDays.join(", ")}</p>
                <p><strong>Timings:</strong> {selectedDoctor.timings.start} - {selectedDoctor.timings.end}</p>
              </div>
              <p className="text-gray-500 italic mt-4">“{selectedDoctor.bio}”</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
