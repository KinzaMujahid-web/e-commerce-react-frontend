import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left */}
        <div className="p-8 text-[#000080]">
          <h1 className="text-3xl font-bold text-center mb-6">LOG IN</h1>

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

            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="hover:underline">Forget Password?</a>
            </div>

            <button className="w-full bg-[#000080] text-white py-3 rounded-full font-semibold hover:bg-[#111827]">
              LOGIN
            </button>

            <p className="text-center text-sm mt-3">
              Don't have an account?{" "}
              <Link to="/signup" className="font-semibold hover:underline">
                Register
              </Link>
            </p>

          </form>
        </div>

        {/* Right */}
        <div className="">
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

export default Login;

