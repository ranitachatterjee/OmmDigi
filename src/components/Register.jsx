

// import React, { useState } from "react";
// import Otp1 from "./Otp1";

// const Register = () => {
//   const [form, setForm] = useState({ username: "", email: "", password: "" });
//   const [showOtp, setShowOtp] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("FORM:", form);

//     // THIS is the correct way to clear fields
//     setForm({ username: "", email: "", password: "" });

//     setShowOtp(true); // Show OTP modal
//   };

  // return (
  //   <div className="relative max-w-sm mx-auto">

      {/* ---------- OTP MODAL ---------- */}
      // {showOtp && (
      //   <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      //     <div className="bg-white rounded-xl p-6 shadow-lg w-[350px] relative">

            {/* Close Modal */}
      //       <button
      //         onClick={() => setShowOtp(false)}
      //         className="absolute top-3 right-3 text-gray-600 text-2xl"
      //       >
      //         ×
      //       </button>

      //       <h2 className="text-xl font-semibold text-center mb-2">
      //         Enter OTP
      //       </h2>
      //       <p className="text-sm text-gray-600 text-center mb-5">
      //         We sent a 4-digit OTP to your email.
      //       </p>

      //       <Otp1 />
      //     </div>
      //   </div>
      // )}

      {/* ---------- REGISTER FORM (hidden when OTP modal opens) ---------- */}
//       {!showOtp && (
//         <>
//           <h4 className="text-xl font-semibold mb-[10.8px]">Create Account</h4>

//           <p className="text-sm text-gray-700 mb-[5.4px]">
//             Your personal data will be used to support your experience throughout
//             this website, to manage access to your account, and for other
//             purposes described in our privacy policy.
//           </p>

//           <form onSubmit={handleSubmit}>
//             <div className="mt-[20px] mb-5">
//               <label className="block mb-2.5 text-sm font-medium">
//                 Username *
//               </label>
//               <input
//                 type="text"
//                 name="username"
//                 value={form.username}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2.5 rounded-base shadow-xs border"
//                 placeholder="Enter username"
//                 required
//               />
//             </div>

//             <div className="mb-5">
//               <label className="block mb-2.5 text-sm font-medium">
//                 Email address *
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2.5 rounded-base shadow-xs border"
//                 placeholder="name@example.com"
//                 required
//               />
//             </div>

//             <div className="mb-5">
//               <label className="block mb-2.5 text-sm font-medium">
//                 Password *
//               </label>
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2.5 rounded-base shadow-xs border"
//                 placeholder="••••••••"
//                 required
//               />
//             </div>

//             <button
//               type="submit"
//               className="text-white bg-amber-400 hover:bg-amber-500 
//               shadow-xs font-medium text-sm px-4 py-2.5 rounded-xl"
//             >
//               Create Account
//             </button>
//           </form>
//         </>
//       )}
//     </div>
//   );
// };

// export default Register;

import React, { useState } from "react";
import Otp1 from "./Otp1";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [showOtp, setShowOtp] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("FORM:", form);
    setForm({ username: "", email: "", password: "" });
    setShowOtp(true);
  };

  return (
    <div className="flex justify-center mt-10 px-4">
      {/* OTP MODAL */}
      {showOtp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-xl w-[360px] relative">
            <button
              onClick={() => setShowOtp(false)}
              className="absolute top-3 right-3 text-gray-700 text-2xl"
            >
              ×
            </button>

            <h2 className="text-xl font-semibold text-center mb-2">Enter OTP</h2>
            <p className="text-sm text-gray-600 text-center mb-5">
              We sent a 4-digit OTP to your email.
            </p>

            <Otp1 />
          </div>
        </div>
      )}

      {/* Register Form */}
      {!showOtp && (
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-md px-8 py-10">
          <h1 className="text-2xl font-semibold text-center mb-6">
            Create Account
          </h1>

          <p className="text-sm text-gray-600 text-center leading-relaxed mb-6">
            Your personal data will be used to support your experience
            throughout this website, manage access to your account, and for
            other purposes described in our privacy policy.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Username */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-800 text-start">
                Username *
              </label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full px-3 py-3 ring-1 ring-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-400 outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-800 text-start">
                Email address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="w-full px-3 py-3 ring-1 ring-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-400 outline-none"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-800 text-start">
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3 py-3 ring-1 ring-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-400 outline-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-500 text-white font-semibold text-sm py-3 rounded-xl shadow-md transition"
            >
              Create Account →
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Register;

