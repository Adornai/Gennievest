"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/gennievestData";

export default function PropertiesPage() {
  const [city, setCity] = useState("All");
  const [category, setCategory] = useState("All");
  const [purpose, setPurpose] = useState("All");
  const [availability, setAvailability] = useState("All");

  const filtered = properties.filter((item) => {
    return (
      (city === "All" || item.city === city) &&
      (category === "All" || item.category === category) &&
      (purpose === "All" || item.purpose === purpose) &&
      (availability === "All" || item.availability === availability)
    );
  });

  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      <section className="bg-emerald-eased py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            Verified Inventory
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">
            Find a Property That Aligns With Your Goals.
          </h1>
          <p className="mt-4 max-w-2xl text-base font-medium text-ivory/90">
            Explore verified property opportunities across Enugu, Asaba, and
            strategic growth corridors—complete with transparent title status and
            payment terms.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Filter Bar */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-champagne/35 bg-surface p-6 shadow-emerald-tint sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-xs font-extrabold tracking-wider text-emerald-dark uppercase">
              Location
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-2 w-full rounded-xl border border-ivory-dark bg-ivory/70 px-3.5 py-2.5 text-sm font-semibold text-ink"
            >
              <option value="All">All Locations</option>
              <option value="Enugu">Enugu</option>
              <option value="Asaba">Asaba</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold tracking-wider text-emerald-dark uppercase">
              Property Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full rounded-xl border border-ivory-dark bg-ivory/70 px-3.5 py-2.5 text-sm font-semibold text-ink"
            >
              <option value="All">All Categories</option>
              <option value="Residential Land">Residential Land</option>
              <option value="Land Banking">Land Banking</option>
              <option value="Residential Buildings">Residential Buildings</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold tracking-wider text-emerald-dark uppercase">
              Property Purpose
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="mt-2 w-full rounded-xl border border-ivory-dark bg-ivory/70 px-3.5 py-2.5 text-sm font-semibold text-ink"
            >
              <option value="All">All Purposes</option>
              <option value="Personal Use">Personal Use</option>
              <option value="Buy-and-Build">Buy-and-Build</option>
              <option value="Land Banking">Land Banking</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold tracking-wider text-emerald-dark uppercase">
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="mt-2 w-full rounded-xl border border-ivory-dark bg-ivory/70 px-3.5 py-2.5 text-sm font-semibold text-ink"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Sold Out">Sold Out</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-champagne/35 bg-surface p-12 text-center shadow-emerald-tint">
            <p className="text-lg font-bold text-emerald-dark">
              No properties matched those exact filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCity("All");
                setCategory("All");
                setPurpose("All");
                setAvailability("All");
              }}
              className="mt-4 rounded-full bg-emerald-brand px-6 py-2.5 text-sm font-bold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}