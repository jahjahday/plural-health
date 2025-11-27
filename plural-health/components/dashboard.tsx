"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FiChevronDown,
  FiChevronRight,
  FiFilter,
  FiBell,
} from "react-icons/fi";

interface Patient {
  id: number;
  name: string;
  image?: string;
  cardId: string;
  gender: string;
  age: string;
  clinic: string;
  wallet: string;
  time: string;
  date: string;
  status: {
    label: string;
    color: string;
    bg: string;
    icon?: string;
  };
}

const dummyPatients: Patient[] = [
  {
    id: 1,
    name: "Akpopodion Endurance",
    cardId: "HOSP29387456",
    gender: "Male",
    age: "21yrs",
    clinic: "Neurology",
    wallet: "120,000",
    time: "11:30 AM",
    date: "22 Sep 2025",
    status: { label: "Processing", color: "#926900", bg: "#FEF3C7" },
  },
  {
    id: 2,
    name: "Boluwatife Olusola",
    image: "/patient1.jpg",
    cardId: "HOSP87654321",
    gender: "Female",
    age: "30yrs",
    clinic: "Ear, Nose & Throat",
    wallet: "230,500",
    time: "05:30 PM",
    date: "22 Sep 2025",
    status: { label: "Not arrived", color: "#B91C1C", bg: "#FEE2E2" },
  },
  {
    id: 3,
    name: "Arlie Mertz",
    cardId: "HOSP76354892",
    gender: "Female",
    age: "23days",
    clinic: "Neurology",
    wallet: "90,000",
    time: "03:45 PM",
    date: "22 Sep 2025",
    status: { label: "Awaiting vitals", color: "#6D28D9", bg: "#EDE9FE" },
  },
];

export default function AppointmentsPage() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-4">
      {/* Top Navigation */}
      <div className="flex justify-between items-center mb-6">
        <Image src="/logo.png" alt="Logo" width={120} height={40} />
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <span>22 September</span>
          <span>09:34 AM</span>
          <div className="flex items-center gap-2">
            {/* <FiBell className="text-xl" /> */}
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
              D
            </div>
            <span>Hi Mr Daniel</span>
          </div>
        </div>
      </div>

      {/* Search Bar and Actions */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-4">
          <button className="bg-blue-800 text-white px-5 py-2 rounded-lg text-sm flex items-center gap-1">
            Add new patient +
          </button>
        </div>
        <div className="w-1/2">
          <input
            type="text"
            placeholder="Find patient"
            className="w-full px-4 py-2 border rounded-lg text-sm shadow-sm"
          />
        </div>
        <button className="bg-blue-800 text-white px-5 py-2 rounded-lg text-sm">
          Create appointment +
        </button>
      </div>

      {/* Filters */}
      <div className="flex justify-between text-sm text-gray-600 mb-3">
        <div className="flex gap-5 items-center">
          <span className="font-semibold">Appointments</span>
          <span>All clinics ▾</span>
          <div className="flex items-center gap-1">
            <FiFilter />
            Sort by
          </div>
        </div>
        <span>1 - 20 of 197 ▸</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm">
        {dummyPatients.map((p) => (
          <div
            key={p.id}
            className="grid grid-cols-6 items-center px-4 py-4 border-b last:border-none hover:bg-gray-50"
          >
            {/* Index and expand icon */}
            <div className="flex items-center gap-2 text-sm">
              <button
                onClick={() =>
                  setExpandedRow(expandedRow === p.id ? null : p.id)
                }
                className="text-gray-500"
              >
                {expandedRow === p.id ? <FiChevronDown /> : <FiChevronRight />}
              </button>
              <span className="font-semibold">{p.id}</span>
            </div>

            {/* Patient Info */}
            <div className="flex items-center gap-3">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name}
                  width={35}
                  height={35}
                  className="rounded-full"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold text-white">
                  {p.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-xs text-gray-500">
                  {p.cardId} • {p.gender} • {p.age}
                </p>
              </div>
            </div>

            {/* Clinic */}
            <p className="text-sm text-gray-700">{p.clinic}</p>

            {/* Wallet balance */}
            <p className="text-sm font-medium">{p.wallet}</p>

            {/* Date and time */}
            <div>
              <p className="text-sm font-semibold text-blue-600">{p.time}</p>
              <p className="text-xs text-gray-500">{p.date}</p>
            </div>

            {/* Status Badge */}
            <div
              className="px-3 py-1 rounded-full text-xs font-medium flex justify-center w-fit ml-auto"
              style={{
                backgroundColor: p.status.bg,
                color: p.status.color,
              }}
            >
              {p.status.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
