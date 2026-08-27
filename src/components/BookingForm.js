"use client";

import { useState } from "react";
import { countryCodes } from "@/data/countryCodes";

const initialFormData = {
  fullName: "",
  countryCode: "+91",
  contactNumber: "",
  email: "",
  dateOfTravel: "",
  numberOfPeople: 1,
  hotelCategory: "",
  numberOfChildren: 0,
};

export default function BookingForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  // Get tomorrow's date for min date attribute
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    // Contact Number
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^\d{7,15}$/.test(formData.contactNumber.trim())) {
      newErrors.contactNumber = "Enter a valid phone number (7-15 digits)";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    // Date of Travel
    if (!formData.dateOfTravel) {
      newErrors.dateOfTravel = "Travel date is required";
    } else {
      const selectedDate = new Date(formData.dateOfTravel);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate <= today) {
        newErrors.dateOfTravel = "Travel date must be in the future";
      }
    }

    // Number of People
    if (!formData.numberOfPeople || parseInt(formData.numberOfPeople) < 1) {
      newErrors.numberOfPeople = "At least 1 person is required";
    }

    // Hotel Category
    if (!formData.hotelCategory) {
      newErrors.hotelCategory = "Please select a hotel category";
    }

    // Number of Children
    if (formData.numberOfChildren < 0) {
      newErrors.numberOfChildren = "Cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setFormData(initialFormData);
      } else {
        setSubmitStatus("error");
        // If server returns field-specific errors
        if (data.errors) {
          setErrors(data.errors);
        }
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setLoading(false);
    }
  };

  // Success State
  if (submitStatus === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">
          Enquiry Submitted Successfully!
        </h3>
        <p className="text-green-700 mb-6">
          Thank you! Our travel expert will contact you within 24 hours to help
          plan your perfect trip.
        </p>
        <button
          onClick={() => setSubmitStatus(null)}
          className="btn-primary"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Error Banner */}
      {submitStatus === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          <p className="font-medium">Something went wrong while submitting your enquiry.</p>
          <p className="text-sm mt-1">Please try again or contact us directly.</p>
        </div>
      )}

      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition ${
            errors.fullName ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Enter your full name"
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
        )}
      </div>

      {/* Contact Number with Country Code */}
      <div>
        <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-1">
          Contact Number <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-2">
          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={handleChange}
            className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
          >
            {countryCodes.map((cc) => (
              <option key={cc.code} value={cc.code}>
                {cc.code} ({cc.country})
              </option>
            ))}
          </select>
          <input
            type="tel"
            id="contactNumber"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition ${
              errors.contactNumber ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter phone number"
          />
        </div>
        {errors.contactNumber && (
          <p className="text-red-500 text-sm mt-1">{errors.contactNumber}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="your@email.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      {/* Date of Travel */}
      <div>
        <label htmlFor="dateOfTravel" className="block text-sm font-medium text-gray-700 mb-1">
          Date of Travel <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="dateOfTravel"
          name="dateOfTravel"
          value={formData.dateOfTravel}
          onChange={handleChange}
          min={getTomorrowDate()}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition ${
            errors.dateOfTravel ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.dateOfTravel && (
          <p className="text-red-500 text-sm mt-1">{errors.dateOfTravel}</p>
        )}
      </div>

      {/* Number of People & Hotel Category - Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="numberOfPeople" className="block text-sm font-medium text-gray-700 mb-1">
            Number of People <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="numberOfPeople"
            name="numberOfPeople"
            value={formData.numberOfPeople}
            onChange={handleChange}
            min="1"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition ${
              errors.numberOfPeople ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.numberOfPeople && (
            <p className="text-red-500 text-sm mt-1">{errors.numberOfPeople}</p>
          )}
        </div>

        <div>
          <label htmlFor="hotelCategory" className="block text-sm font-medium text-gray-700 mb-1">
            Hotel Category <span className="text-red-500">*</span>
          </label>
          <select
            id="hotelCategory"
            name="hotelCategory"
            value={formData.hotelCategory}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white transition ${
              errors.hotelCategory ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value="">Select category</option>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Luxury">Luxury</option>
          </select>
          {errors.hotelCategory && (
            <p className="text-red-500 text-sm mt-1">{errors.hotelCategory}</p>
          )}
        </div>
      </div>

      {/* Number of Children */}
      <div>
        <label htmlFor="numberOfChildren" className="block text-sm font-medium text-gray-700 mb-1">
          Number of Children (optional)
        </label>
        <input
          type="number"
          id="numberOfChildren"
          name="numberOfChildren"
          value={formData.numberOfChildren}
          onChange={handleChange}
          min="0"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition ${
            errors.numberOfChildren ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.numberOfChildren && (
          <p className="text-red-500 text-sm mt-1">{errors.numberOfChildren}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Submitting...
          </>
        ) : (
          "Submit Enquiry"
        )}
      </button>
    </form>
  );
}
