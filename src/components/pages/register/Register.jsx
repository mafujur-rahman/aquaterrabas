"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      router.push("/dashboard"); // redirect after registration
    }, 1500);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4">

      {/* Full-Screen Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/service-about.jpg"
          alt="Background"
          fill
          className="object-cover"
        />
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Centered Glass Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl p-8 sm:p-10 
                      bg-white/20 backdrop-blur-md border border-white/30 shadow-lg">
        
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center drop-shadow-lg">
          Create Your Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-white font-medium mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#49b94e] bg-white/30 text-white placeholder-white"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white font-medium mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#49b94e] bg-white/30 text-white placeholder-white"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white font-medium mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#49b94e] bg-white/30 text-white placeholder-white"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-white font-medium mb-1">Confirm Password</label>
            <input
              type="password"
              required
              placeholder="Confirm your password"
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#49b94e] bg-white/30 text-white placeholder-white"
            />
          </div>

          {/* Styled Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#49b94e] text-white font-semibold py-2 px-6 rounded-md border-2 border-[#49b94e] hover:bg-transparent hover:text-[#49b94e] transition-all duration-300"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-white">
          Already have an account?{" "}
          <a href="/login" className="text-[#97f03d] font-medium hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
