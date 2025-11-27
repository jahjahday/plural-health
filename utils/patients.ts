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
  new?: string;
  status: {
    label: string;
    color: string;
    bg: string;
    icon?: string;
  };
}

export const dummyPatients: Patient[] = [
  {
    id: 1,
    name: "Akpopodion Endurance",
    cardId: "HOSP29387456",
    image: "/patient-1.png",
    new: "New",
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
    image: "/patient-2.png",
    cardId: "HOSP87654321",
    new: "New",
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
    new: "New",
    gender: "Female",
    age: "23days",
    clinic: "Neurology",
    wallet: "90,000",
    time: "03:45 PM",
    date: "22 Sep 2025",
    status: { label: "Awaiting vitals", color: "#6D28D9", bg: "#EDE9FE" },
  },
  {
    id: 4,
    name: "Akuchi Amadi",
    cardId: "HOSP98765432",
    image: "/patient-4.png",
    gender: "Female",
    age: "11mths",
    clinic: "Accident & Emergency",
    wallet: "100,000",
    time: "02:00 PM",
    date: "22 Sep 2025",
    status: { label: "Not arrived", color: "#B91C1C", bg: "#FEE2E2" },
  },
  {
    id: 5,
    name: "Omolola Bakare",
    image: "/patient-5.png",
    cardId: "HOSP23456789",
    gender: "Female",
    age: "26yrs",
    clinic: "Accident & Emergency",
    wallet: "180,000",
    time: "01:15 PM",
    date: "22 Sep 2025",
    status: { label: "Awaiting doctor", color: "#7C3AED", bg: "#F3E8FF" },
  },
  {
    id: 6,
    name: "Ayobami Musa",
    cardId: "HOSP34567890",
    gender: "Female",
    age: "11mths",
    clinic: "Accident & Emergency",
    wallet: "190,000",
    time: "12:45 PM",
    date: "22 Sep 2025",
    status: { label: "Admitted to ward", color: "#1D4ED8", bg: "#DBEAFE" },
  },
  {
    id: 7,
    name: "Ngozi Okeke",
    cardId: "HOSP45678901",
    gender: "Female",
    age: "10yrs",
    clinic: "Accident & Emergency",
    wallet: "200,000",
    time: "10:00 AM",
    date: "22 Sep 2025",
    status: { label: "Transferred to A&E", color: "#F97316", bg: "#FFEDD5" },
  },
  {
    id: 8,
    name: "Chinwe Aziwe",
    cardId: "HOSP56789012",
    gender: "Female",
    age: "11mths",
    clinic: "Accident & Emergency",
    wallet: "210,000",
    time: "08:00 AM",
    date: "22 Sep 2025",
    status: { label: "Seen doctor", color: "#15803D", bg: "#DCFCE7" },
  },
  {
    id: 9,
    name: "Samuel Oti",
    image: "/patient3.jpg",
    cardId: "HOSP67890123",
    gender: "Male",
    age: "44yrs",
    clinic: "Orthopedics",
    wallet: "155,000",
    time: "09:15 AM",
    date: "22 Sep 2025",
    status: { label: "Processing", color: "#926900", bg: "#FEF3C7" },
  },
  {
    id: 10,
    name: "Janet Okojie",
    cardId: "HOSP78901234",
    gender: "Female",
    age: "2yrs",
    clinic: "Pediatrics",
    wallet: "75,000",
    time: "11:00 AM",
    date: "22 Sep 2025",
    status: { label: "Awaiting vitals", color: "#6D28D9", bg: "#EDE9FE" },
  },
  {
    id: 11,
    name: "Peter Adams",
    cardId: "HOSP89012345",
    gender: "Male",
    age: "38yrs",
    clinic: "Cardiology",
    wallet: "300,000",
    time: "04:30 PM",
    date: "22 Sep 2025",
    status: { label: "Not arrived", color: "#B91C1C", bg: "#FEE2E2" },
  },
  {
    id: 12,
    name: "Ruth Emmanuel",
    cardId: "HOSP90123456",
    gender: "Female",
    age: "19yrs",
    clinic: "General Medicine",
    wallet: "110,500",
    time: "01:00 PM",
    date: "22 Sep 2025",
    status: { label: "Seen doctor", color: "#15803D", bg: "#DCFCE7" },
  },
];
