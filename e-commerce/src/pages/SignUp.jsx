import React from "react";
import { Link } from "react-router-dom";

function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left */}
        <div className="p-8 text-[#000080]">
          <h1 className="text-3xl font-bold text-center mb-6">SIGN UP</h1>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="UserName"
              required
              className="w-full border-2 border-[#000080] rounded-full px-5 py-3 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              required
              className="w-full border-2 border-[#000080] rounded-full px-5 py-3 outline-none"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              required
              className="w-full border-2 border-[#000080] rounded-full px-5 py-3 outline-none"
            />

            <button className="w-full bg-[#000080] text-white py-3 rounded-full font-semibold hover:bg-[#111827]">
              SIGNUP
            </button>

            <p className="text-center text-sm mt-3">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold hover:underline">
                Login
              </Link>
            </p>

          </form>
        </div>

        {/* Right */}
        <div className="hidden md:block">
          <img
            src="src/assets/AMISTA.png"
            alt="logo"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
}


export default SignUp
