import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const RegisterForm = () => {
  const [form, setForm] = useState({
    mobile: "",
    surname: "",
    name: "",
    dob: "",
    gender: "",
    email: "",
    confirmEmail: "",
    password: "",
    address: "",
    state: "",
    city: "",
    pincode: "",
    ciap: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const getPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*#?&]/.test(password)) score++;

    if (score <= 1) return { label: "Weak", color: "bg-red-500", percent: 20 };
    if (score === 2)
      return { label: "Fair", color: "bg-orange-500", percent: 40 };
    if (score === 3)
      return { label: "Good", color: "bg-yellow-500", percent: 60 };
    if (score === 4)
      return { label: "Strong", color: "bg-blue-500", percent: 80 };
    return { label: "Very Strong", color: "bg-green-600", percent: 100 };
  };

  const strength = getPasswordStrength(form.password);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      if (!/^\d*$/.test(value) || value.length > 10) return;
    }

    setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
    const err = {};
    Object.keys(form).forEach((k) => {
      if (!form[k] && k !== "ciap") err[k] = "Required";
    });

    if (form.mobile.length !== 10) err.mobile = "Mobile must be 10 digits";
    if (form.email !== form.confirmEmail)
      err.confirmEmail = "Emails do not match";
    if (form.password.length < 8) err.password = "Minimum 8 characters";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const vErrors = validateForm();
    setErrors(vErrors);

    if (Object.keys(vErrors).length > 0) {
      toast.error("Please fix the errors");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:8000/api/register",
        {
          ...form,
          mobile: form.mobile.replace(/^0+/, ""), // safe
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      toast.success("Registration completed successfully 🎉");

      setForm({
        mobile: "",
        surname: "",
        name: "",
        dob: "",
        gender: "",
        email: "",
        confirmEmail: "",
        password: "",
        address: "",
        state: "",
        city: "",
        pincode: "",
        ciap: "",
      });
      setErrors({});
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto p-6 rounded-xl shadow bg-white dark:bg-gray-900"
    >
      <h2 className="text-xl font-semibold mb-4 dark:text-white">
        GPICC Registration Form
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          ["mobile", "Mobile *"],
          ["surname", "Surname *"],
          ["name", "Name *"],
          ["dob", "DOB *", "date"],
          ["email", "Email *", "email"],
          ["confirmEmail", "Confirm Email *", "email"],
          ["address", "Address *"],
          ["state", "State *"],
          ["city", "City *"],
          ["pincode", "Pincode *"],
        ].map(([name, label, type = "text"]) => (
          <div key={name}>
            <label className="text-sm dark:text-gray-300">{label}</label>
            <input
              type={type}
              name={name}
              value={form[name]}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded border dark:bg-gray-800 dark:text-white"
            />
            {errors[name] && (
              <p className="text-xs text-red-500">{errors[name]}</p>
            )}
          </div>
        ))}

        {/* Password */}
        <div>
          <label className="text-sm dark:text-gray-300">Password *</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded border dark:bg-gray-800 dark:text-white"
          />

          {form.password && (
            <>
              <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded mt-2">
                <div
                  className={`h-2 rounded ${strength.color}`}
                  style={{ width: `${strength.percent}%` }}
                />
              </div>
              <p className="text-xs mt-1 dark:text-gray-300">
                Strength: <b>{strength.label}</b>
              </p>
            </>
          )}

          {errors.password && (
            <p className="text-xs text-red-500">{errors.password}</p>
          )}
        </div>

        {/* CIAP */}
        <div>
          <label className="text-sm">CIAP Number</label>
          <input
            name="ciap"
            value={form.ciap}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded border dark:bg-gray-800 dark:text-white"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="text-sm">Gender *</label>
          <div className="flex gap-6 mt-2">
            {["Male", "Female"].map((g) => (
              <label key={g} className="flex gap-2">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={handleChange}
                />
                {g}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 text-right">
        <button
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          {loading ? "Processing..." : "Submit"}
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;

/////////////////// REGISTER FORM /////////////////

// import React, { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const PAYMENT_AMOUNT = 500;

// const RegisterForm = () => {
//   const [form, setForm] = useState({
//     mobile: "",
//     surname: "",
//     name: "",
//     dob: "",
//     gender: "",
//     email: "",
//     confirmEmail: "",
//     password: "",
//     address: "",
//     state: "",
//     city: "",
//     pincode: "",
//     ciap: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   // Password strength (unchanged)
//   const getPasswordStrength = (password) => {
//     let score = 0;
//     if (password.length >= 8) score++;
//     if (/[a-z]/.test(password)) score++;
//     if (/[A-Z]/.test(password)) score++;
//     if (/[0-9]/.test(password)) score++;
//     if (/[@$!%*#?&]/.test(password)) score++;

//     if (score <= 1) return { label: "Weak", color: "bg-red-500", percent: 20 };
//     if (score === 2)
//       return { label: "Fair", color: "bg-orange-500", percent: 40 };
//     if (score === 3)
//       return { label: "Good", color: "bg-yellow-500", percent: 60 };
//     if (score === 4)
//       return { label: "Strong", color: "bg-blue-500", percent: 80 };
//     return { label: "Very Strong", color: "bg-green-600", percent: 100 };
//   };

//   const strength = getPasswordStrength(form.password);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "mobile") {
//       if (!/^\d*$/.test(value) || value.length > 10) return;
//     }

//     setForm({ ...form, [name]: value });
//   };

//   const validateForm = () => {
//     const err = {};
//     Object.keys(form).forEach((k) => {
//       if (!form[k] && k !== "ciap") err[k] = "Required";
//     });

//     if (form.mobile.length !== 10) err.mobile = "Mobile must be 10 digits";
//     if (form.email !== form.confirmEmail)
//       err.confirmEmail = "Emails do not match";
//     if (form.password.length < 8) err.password = "Minimum 8 characters";

//     return err;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const vErrors = validateForm();
//     setErrors(vErrors);

//     if (Object.keys(vErrors).length > 0) {
//       toast.error("Please fix the errors");
//       return;
//     }

//     try {
//       setLoading(true);

//       // 1. Create Razorpay Order
//       const orderRes = await axios.post(
//         "http://localhost:8000/api/razorpay/order",
//         {
//           amount: PAYMENT_AMOUNT,
//         }
//       );

//       const order = orderRes.data.order;

//       const options = {
//         key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//         amount: order.amount,
//         currency: "INR",
//         name: "GPICC",
//         description: "Registration Fee ₹500",
//         order_id: order.id,

//         handler: async function (response) {
//           try {
//             await axios.post(
//               "http://localhost:8000/api/register",
//               {
//                 ...form,
//                 mobile: form.mobile.replace(/^0+/, ""), // 🔥 IMPORTANT
//                 razorpay_order_id: order.id,
//                 razorpay_payment_id: response.razorpay_payment_id,
//                 razorpay_signature: response.razorpay_signature,
//               },
//               {
//                 headers: {
//                   "Content-Type": "application/json",
//                   Accept: "application/json",
//                 },
//               }
//             );

//             toast.success("Payment successful & registration completed! 🎉");

//             setForm({
//               mobile: "",
//               surname: "",
//               name: "",
//               dob: "",
//               gender: "",
//               email: "",
//               confirmEmail: "",
//               password: "",
//               address: "",
//               state: "",
//               city: "",
//               pincode: "",
//               ciap: "",
//             });
//             setErrors({});
//           } catch (err) {
//             toast.error(
//               err.response?.data?.message ||
//                 "Payment done but registration failed"
//             );
//           }
//         },

//         modal: {
//           ondismiss: () => {
//             setLoading(false);
//             toast.error("Payment cancelled");
//           },
//         },

//         theme: { color: "#2563eb" },
//       };

//       new window.Razorpay(options).open();
//     } catch (err) {
//       console.error("Order creation failed:", err);
//       toast.error("Failed to initiate payment");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // UI - completely unchanged
//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="w-full max-w-5xl mx-auto p-6 rounded-xl shadow bg-white dark:bg-gray-900"
//     >
//       <h2 className="text-xl font-semibold mb-4 dark:text-white">
//         GPICC Registration Form
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {[
//           ["mobile", "Mobile *"],
//           ["surname", "Surname *"],
//           ["name", "Name *"],
//           ["dob", "DOB *", "date"],
//           ["email", "Email *", "email"],
//           ["confirmEmail", "Confirm Email *", "email"],
//           ["address", "Address *"],
//           ["state", "State *"],
//           ["city", "City *"],
//           ["pincode", "Pincode *"],
//         ].map(([name, label, type = "text"]) => (
//           <div key={name}>
//             <label className="text-sm dark:text-gray-300">{label}</label>
//             <input
//               type={type}
//               name={name}
//               value={form[name]}
//               onChange={handleChange}
//               className="w-full px-3 py-2 rounded border dark:bg-gray-800 dark:text-white"
//             />
//             {errors[name] && (
//               <p className="text-xs text-red-500">{errors[name]}</p>
//             )}
//           </div>
//         ))}

//         {/* Password */}
//         <div>
//           <label className="text-sm dark:text-gray-300">Password *</label>
//           <input
//             type="password"
//             name="password"
//             value={form.password}
//             onChange={handleChange}
//             className="w-full px-3 py-2 rounded border dark:bg-gray-800 dark:text-white"
//           />

//           {form.password && (
//             <>
//               <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded mt-2">
//                 <div
//                   className={`h-2 rounded ${strength.color}`}
//                   style={{ width: `${strength.percent}%` }}
//                 />
//               </div>
//               <p className="text-xs mt-1 dark:text-gray-300">
//                 Strength: <b>{strength.label}</b>
//               </p>
//             </>
//           )}

//           {errors.password && (
//             <p className="text-xs text-red-500">{errors.password}</p>
//           )}
//         </div>

//         {/* CIAP */}
//         <div>
//           <label className="text-sm">CIAP Number</label>
//           <input
//             name="ciap"
//             value={form.ciap}
//             onChange={handleChange}
//             className="w-full px-3 py-2 rounded border dark:bg-gray-800 dark:text-white"
//           />
//         </div>

//         {/* Gender */}
//         <div>
//           <label className="text-sm">Gender *</label>
//           <div className="flex gap-6 mt-2">
//             {["Male", "Female"].map((g) => (
//               <label key={g} className="flex gap-2">
//                 <input
//                   type="radio"
//                   name="gender"
//                   value={g}
//                   checked={form.gender === g}
//                   onChange={handleChange}
//                 />
//                 {g}
//               </label>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="mt-6 text-right">
//         <button
//           disabled={loading}
//           className="px-6 py-2 bg-blue-600 text-white rounded"
//         >
//           {loading ? "Processing..." : "Pay ₹500 & Submit"}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default RegisterForm;
