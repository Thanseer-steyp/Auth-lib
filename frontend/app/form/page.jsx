"use client";

import { useState } from "react";
import axios from "axios";

export default function LeadForm() {
  const INITIAL_FORM = {
    full_name: "",
    designation: "",
    company_name: "",
    email: "",
    phone_whatsapp: "",
    location: "",
    project_type: "",
    project_details: "",
    venture_turnover: "",
    asset_value: "",
    current_status: "",
    crisis_needs: [],
    need_from_talrop: "",
  };
  const [form, setForm] = useState(INITIAL_FORM);
  const [otherText, setOtherText] = useState("");
  const [alert, setAlert] = useState({
    type: "",
    message: "",
    visible: false,
  });
  const showAlert = (type, message) => {
    setAlert({ type, message, visible: true });

    setTimeout(() => {
      setAlert((prev) => ({ ...prev, visible: false }));
    }, 4000);
  };

  const closeAlert = () => {
    setAlert((prev) => ({ ...prev, visible: false }));
  };

  const CRISIS_OPTIONS = [
    "Investor refunds / pressure",
    "Cash flow collapse",
    "Sales and growth stagnation",
    "Execution stalled",
    "Legal / compliance issues",
    "Tech architecture or product failure",
    "Team breakdown / governance issues",
    "PR crisis / reputation risk",
    "Distribution / market access blocked",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      if (name === "project_type") {
        return {
          ...prev,
          project_type: value,
          venture_turnover: "",
          asset_value: "",
        };
      }

      return { ...prev, [name]: value };
    });
  };

  const toggleCrisis = (value) => {
    setForm((prev) => {
      const exists = prev.crisis_needs.includes(value);

      // Remove
      if (exists) {
        return {
          ...prev,
          crisis_needs: prev.crisis_needs.filter((v) => v !== value),
        };
      }

      // Add
      return {
        ...prev,
        crisis_needs: [...prev.crisis_needs, value],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const crisisList = form.crisis_needs.filter((v) => v !== "Other");

    if (form.crisis_needs.includes("Other") && otherText.trim()) {
      crisisList.push(otherText.trim());
    }

    const payload = {
      ...form,
      venture_turnover: form.venture_turnover || null,
      asset_value: form.asset_value || null,
      crisis_needs: crisisList,
    };
    try {
      await axios.post("http://localhost:8000/api/v1/leads/leads/", payload);

      // ✅ RESET FORM
      setForm(INITIAL_FORM);
      setOtherText("");

      showAlert("success", "Your form has been submitted successfully.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data
          ? "Submission failed. Please check your inputs."
          : "Server error. Try again later."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 text-gray-900">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-3xl rounded-xl bg-white shadow-xl p-8"
      >
        <h2 className="text-2xl font-semibold text-gray-900">
          Crisis Intake Form
        </h2>
        <p className="mt-1 text-sm text-gray-700">
          Confidential information to assess how Talrop can support you
        </p>

        {/* Contact */}
        <h3 className="mt-8 border-b pb-2 text-sm font-semibold text-gray-900">
          Contact Information
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">Full Name</label>
            <input
              name="full_name"
              value={form.full_name}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">Role / Designation</label>
            <input
              name="designation"
              value={form.designation}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">
              Company / Project Name
            </label>
            <input
              name="company_name"
              value={form.company_name}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">Phone / WhatsApp</label>
            <input
              name="phone_whatsapp"
              value={form.phone_whatsapp}
              type="number"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">Location</label>
            <input
              name="location"
              value={form.location}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Project */}
        <h3 className="mt-8 border-b pb-2 text-sm font-semibold text-gray-900">
          Project Details
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1 sm:col-span-2">
            <label className="text-xs font-medium">Project Type</label>
            <select
              name="project_type"
              value={form.project_type}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="venture">Venture</option>
              <option value="real_estate">Real Estate Project</option>
            </select>
          </div>
          <div className="flex flex-col gap-1 sm:col-span-2">
            <label className="text-xs font-medium">Project Description</label>
            <textarea
              name="project_details"
              value={form.project_details}
              className="min-h-[100px] rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Size */}
        <h3 className="mt-8 border-b pb-2 text-sm font-semibold text-gray-900">
          Size & Status
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {form.project_type !== "real_estate" && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium">
                {form.project_type === "venture"
                  ? "Venture Turnover"
                  : "Turnover / Value"}
              </label>

              <select
                name="venture_turnover"
                value={form.venture_turnover}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Range_below_10Cr">&lt; ₹10Cr</option>
                <option value="Range_10Cr_25Cr">₹10–25Cr</option>
                <option value="Range_25Cr_50Cr">₹25–50Cr</option>
                <option value="Range_50Cr_100Cr">₹50–100Cr</option>
                <option value="Range_above_100Cr">₹100Cr+</option>
              </select>
            </div>
          )}

          {form.project_type === "real_estate" && (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-medium">Asset Value</label>

    <select
      name="asset_value"
      value={form.asset_value}
      className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
      onChange={handleChange}
      required
    >
      <option value="">Select</option>
      <option value="Range_below_10Cr">&lt; ₹10Cr</option>
      <option value="Range_10Cr_25Cr">₹10–25Cr</option>
      <option value="Range_25Cr_50Cr">₹25–50Cr</option>
      <option value="Range_50Cr_100Cr">₹50–100Cr</option>
      <option value="Range_above_100Cr">₹100Cr+</option>
    </select>
  </div>
)}

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium">Current Status</label>
            <select
              name="current_status"
              value={form.current_status}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="active">Active</option>
              <option value="stalled">Stalled</option>
              <option value="under_stress">Under stress</option>
              <option value="litigation">Litigation stage</option>
              <option value="debt_pressure">Debt pressure</option>
              <option value="investor_pressure">Investor pressure</option>
            </select>
          </div>
        </div>

        {/* Crisis */}
        <h3 className="mt-8 border-b pb-2 text-sm font-semibold text-gray-900">
          Crisis Mode Needs
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CRISIS_OPTIONS.map((option) => (
            <label key={option} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 accent-black"
                checked={form.crisis_needs.includes(option)}
                onChange={() => toggleCrisis(option)}
              />
              {option}
            </label>
          ))}

          {form.crisis_needs.includes("Other") && (
            <div className="sm:col-span-2 mt-2">
              <input
                type="text"
                value={otherText}
                placeholder="Enter your need"
                onChange={(e) => setOtherText(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
        focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          )}
        </div>

        {/* Summary */}
        <h3 className="mt-8 border-b pb-2 text-sm font-semibold text-gray-900">
          Summary
        </h3>
        <div className="mt-4 flex flex-col gap-1">
          <label className="text-xs font-medium">
            In one line, what happened and what you need from Talrop
          </label>
          <textarea
            name="need_from_talrop"
            value={form.need_from_talrop}
            className="min-h-[90px] rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-2 focus:ring-gray-900"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="mt-8 w-full rounded-xl bg-black py-3 text-sm font-medium text-white hover:bg-gray-900"
        >
          Submit Form
        </button>
      </form>
      {alert.visible && (
        <div className="fixed top-6 right-6 z-50 w-[360px]">
          <div
            className={`rounded-xl border px-4 py-3 shadow-lg transition-all
        ${
          alert.type === "success"
            ? "bg-green-50 border-green-200 text-green-900"
            : "bg-red-50 border-red-200 text-red-900"
        }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">
                  {alert.type === "success" ? "Success" : "Error"}
                </p>
                <p className="mt-1 text-sm leading-snug">{alert.message}</p>
              </div>

              <button
                onClick={closeAlert}
                className="text-lg leading-none opacity-60 hover:opacity-100"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
