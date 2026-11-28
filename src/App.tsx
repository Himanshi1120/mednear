import { useEffect, useMemo, useState, type FormEvent } from "react";
import "./App.css";

type Medicine = {
  id: number;
  name: string;
  generic: string;
  activeIngredient: string;
  category: string;
  form: string;
  strength: string;
  manufacturer: string;
  description: string;
  uses: string;
  precautions: string;
  sideEffects: string;
  interactions: string;
  storage: string;
  prescription: string;
};

type Pharmacy = {
  id: number;
  name: string;
  city: string;
  locality: string;
  pincode: string;
  address: string;
  distance: number;
  rating: string;
  hours: string;
  phone: string;
  demoOpen: boolean;
};

type InventoryEntry = {
  id: string;
  pharmacyId: number;
  medicineId: number;
  quantity: number;
  price: number;
  batchNumber: string;
  expiryDate: string;
  updatedAt: string;
};

type StockConfidence = "confirmed" | "stale" | "unknown";

type PharmacyAvailability = {
  confidence: StockConfidence;
  available: number;
  reported: number;
  updatedAt: string | null;
};

type ReservationStatus =
  | "Pending"
  | "Confirmed"
  | "Rejected"
  | "Ready for Pickup"
  | "Collected"
  | "Cancelled"
  | "Expired";

type Reservation = {
  id: string;
  pharmacyId: number;
  medicineId: number;
  quantity: number;
  status: ReservationStatus;
  createdAt: string;
  expiresAt: string;
};

type SearchEvent = {
  medicineId: number | null;
  query: string;
  available: boolean;
  createdAt: string;
};

type StockEvent = {
  pharmacyId: number;
  medicineId: number;
  delta: number;
  createdAt: string;
};

type DemoData = {
  inventory: InventoryEntry[];
  reservations: Reservation[];
  searches: SearchEvent[];
  stockEvents: StockEvent[];
};

const medicines: Medicine[] = [
  {
    id: 1,
    name: "Dolo 650",
    generic: "Paracetamol",
    activeIngredient: "Paracetamol",
    category: "Pain & Fever",
    form: "Tablet",
    strength: "650 mg",
    manufacturer: "Micro Labs (demo listing)",
    description: "Sample catalogue entry containing paracetamol.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Follow the directions provided by your healthcare professional and the official product leaflet.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Pack and prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 2,
    name: "Cetirizine 10",
    generic: "Cetirizine Hydrochloride",
    activeIngredient: "Cetirizine hydrochloride",
    category: "Allergy",
    form: "Tablet",
    strength: "10 mg",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for a cetirizine product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Follow the directions provided by your healthcare professional and the official product leaflet.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Pack and prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 3,
    name: "Azithromycin 500",
    generic: "Azithromycin",
    activeIngredient: "Azithromycin",
    category: "Antibiotic",
    form: "Tablet",
    strength: "500 mg",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for an azithromycin product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Do not start, stop or change a prescribed medicine based on this demo. Follow your clinician's instructions.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 4,
    name: "ORS Sachet",
    generic: "Oral Rehydration Salts",
    activeIngredient: "Glucose and electrolyte salts (demo text)",
    category: "Hydration",
    form: "Powder for oral solution",
    strength: "As printed on pack",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for an oral rehydration salts product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Follow preparation instructions on the actual product pack.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Pack and prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 5,
    name: "Metformin 500",
    generic: "Metformin Hydrochloride",
    activeIngredient: "Metformin hydrochloride",
    category: "Diabetes Care",
    form: "Tablet",
    strength: "500 mg",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for a metformin product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Do not start, stop or change a prescribed medicine based on this demo. Follow your clinician's instructions.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 6,
    name: "Pantoprazole 40",
    generic: "Pantoprazole",
    activeIngredient: "Pantoprazole",
    category: "Digestive Health",
    form: "Tablet",
    strength: "40 mg",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for a pantoprazole product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Follow the directions provided by your healthcare professional and the official product leaflet.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Pack and prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 7,
    name: "Vitamin C 500",
    generic: "Ascorbic Acid",
    activeIngredient: "Ascorbic acid",
    category: "Vitamins",
    form: "Tablet",
    strength: "500 mg",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for a vitamin C product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Follow the directions provided by your healthcare professional and the official product leaflet.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Pack and prescription requirements vary. Confirm with a pharmacist.",
  },
  {
    id: 8,
    name: "Amoxicillin 500",
    generic: "Amoxicillin",
    activeIngredient: "Amoxicillin",
    category: "Antibiotic",
    form: "Capsule",
    strength: "500 mg",
    manufacturer: "Illustrative listing",
    description: "Sample catalogue entry for an amoxicillin product.",
    uses: "Common-use information is unverified in this demo. Check the official pack information and ask a qualified professional.",
    precautions: "Do not start, stop or change a prescribed medicine based on this demo. Follow your clinician's instructions.",
    sideEffects: "Not verified for this demo. Refer to the official product leaflet.",
    interactions: "Not verified for this demo. Ask a pharmacist or clinician about your medicines.",
    storage: "Follow the storage instructions printed on the actual pack.",
    prescription: "Prescription requirements vary. Confirm with a pharmacist.",
  },
];

const pharmacies: Pharmacy[] = [
  {
    id: 1,
    name: "WellCare Pharmacy",
    city: "Gandhinagar",
    locality: "Sector 21",
    pincode: "382021",
    address: "Sector 21 Market, Gandhinagar, Gujarat",
    distance: 0.8,
    rating: "4.8",
    hours: "9:00 AM – 10:00 PM",
    phone: "+91 98765 10001",
    demoOpen: true,
  },
  {
    id: 2,
    name: "City Medicos",
    city: "Gandhinagar",
    locality: "Infocity Road",
    pincode: "382007",
    address: "Infocity Road, Gandhinagar, Gujarat",
    distance: 1.6,
    rating: "4.6",
    hours: "8:30 AM – 11:00 PM",
    phone: "+91 98765 10002",
    demoOpen: true,
  },
  {
    id: 3,
    name: "HealthFirst Chemist",
    city: "Gandhinagar",
    locality: "Kudasan",
    pincode: "382421",
    address: "Kudasan Circle, Gandhinagar, Gujarat",
    distance: 2.4,
    rating: "4.7",
    hours: "9:00 AM – 9:30 PM",
    phone: "+91 98765 10003",
    demoOpen: false,
  },
  {
    id: 4,
    name: "Green Cross Pharmacy",
    city: "Gandhinagar",
    locality: "Sargasan",
    pincode: "382006",
    address: "Sargasan Cross Road, Gandhinagar, Gujarat",
    distance: 3.1,
    rating: "4.5",
    hours: "10:00 AM – 10:00 PM",
    phone: "+91 98765 10004",
    demoOpen: true,
  },
];

const categories = [
  "All",
  "Pain & Fever",
  "Allergy",
  "Antibiotic",
  "Hydration",
  "Diabetes Care",
  "Digestive Health",
  "Vitamins",
];

const storageKey = "mednear-demo-v1";
const freshnessWindowMs = 4 * 60 * 60 * 1000;
const futureTimestampToleranceMs = 5000;
const activeReservationStatuses: ReservationStatus[] = [
  "Pending",
  "Confirmed",
  "Ready for Pickup",
];
const allReservationStatuses: ReservationStatus[] = [
  "Pending",
  "Confirmed",
  "Rejected",
  "Ready for Pickup",
  "Collected",
  "Cancelled",
  "Expired",
];

function createSeedData(): DemoData {
  const daysFromNow = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
  };
  const entries: Array<[number, number, number, number, string, number]> = [
    [1, 1, 24, 30, "WL-2408-A", 210],
    [1, 2, 12, 18, "WL-2408-B", 100],
    [1, 3, 5, 65, "WL-2407-C", 30],
    [1, 4, 18, 22, "WL-2408-D", 180],
    [1, 5, 4, 28, "WL-2406-E", 45],
    [1, 6, 9, 42, "WL-2408-F", 150],
    [1, 8, 2, 48, "WL-2405-H", 20],
    [2, 1, 15, 32, "CM-2408-A", 150],
    [2, 2, 3, 20, "CM-2407-B", 45],
    [2, 3, 0, 62, "CM-2408-C", 120],
    [2, 5, 14, 30, "CM-2408-E", 210],
    [2, 7, 6, 55, "CM-2408-G", 90],
    [3, 1, 7, 34, "HF-2408-A", 160],
    [3, 4, 2, 24, "HF-2407-D", 35],
    [3, 6, 8, 40, "HF-2408-F", 180],
    [4, 1, 0, 31, "GC-2408-A", 120],
    [4, 3, 4, 68, "GC-2408-C", 60],
    [4, 8, 9, 50, "GC-2408-H", 240],
  ];
  const staleSampleIndexes = new Set([8, 13]);
  return {
    inventory: entries.map(([pharmacyId, medicineId, quantity, price, batchNumber, expiryDays], index) => ({
      id: `seed-${index + 1}`,
      pharmacyId,
      medicineId,
      quantity,
      price,
      batchNumber,
      expiryDate: daysFromNow(expiryDays),
      updatedAt: new Date(
        Date.now() - (staleSampleIndexes.has(index) ? 26 * 60 * 60 * 1000 : 0),
      ).toISOString(),
    })),
    reservations: [],
    searches: [],
    stockEvents: [],
  };
}

function loadDemoData(): { data: DemoData; error: string } {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return { data: createSeedData(), error: "" };
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "inventory" in parsed &&
      "reservations" in parsed &&
      "searches" in parsed &&
      Array.isArray(parsed.inventory) &&
      Array.isArray(parsed.reservations) &&
      Array.isArray(parsed.searches)
    ) {
      const saved = parsed as DemoData;
      return {
        data: {
          ...saved,
          stockEvents: Array.isArray(saved.stockEvents) ? saved.stockEvents : [],
        },
        error: "",
      };
    }
    return { data: createSeedData(), error: "Saved demo data was invalid. Sample data has been restored." };
  } catch {
    return { data: createSeedData(), error: "Saved demo data could not be read. Sample data is shown instead." };
  }
}

function formatUpdated(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function availableQuantity(
  pharmacyId: number,
  medicineId: number,
  data: DemoData,
  now: number,
) {
  const stock = data.inventory
    .filter(
      (item) =>
        item.pharmacyId === pharmacyId &&
        item.medicineId === medicineId &&
        new Date(`${item.expiryDate}T23:59:59`).getTime() >= now,
    )
    .reduce((total, item) => total + item.quantity, 0);
  const held = data.reservations
    .filter(
      (reservation) =>
        reservation.pharmacyId === pharmacyId &&
        reservation.medicineId === medicineId &&
        activeReservationStatuses.includes(reservation.status) &&
        new Date(reservation.expiresAt).getTime() > now,
    )
    .reduce((total, reservation) => total + reservation.quantity, 0);
  return Math.max(0, stock - held);
}

function hasFreshInventoryUpdate(entry: InventoryEntry, now: number) {
  const updatedAt = new Date(entry.updatedAt).getTime();
  if (!Number.isFinite(updatedAt)) return false;
  const age = now - updatedAt;
  return age >= -futureTimestampToleranceMs && age <= freshnessWindowMs;
}

function getPharmacyAvailability(
  pharmacyId: number,
  medicineId: number,
  data: DemoData,
  now: number,
): PharmacyAvailability {
  const listings = data.inventory.filter(
    (entry) => entry.pharmacyId === pharmacyId && entry.medicineId === medicineId,
  );
  if (listings.length === 0) {
    return { confidence: "unknown", available: 0, reported: 0, updatedAt: null };
  }
  const updatedAt = listings
    .map((entry) => entry.updatedAt)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];
  const currentListings = listings.filter(
    (entry) => new Date(`${entry.expiryDate}T23:59:59`).getTime() >= now,
  );
  const freshListings = currentListings.filter((entry) => hasFreshInventoryUpdate(entry, now));
  const held = data.reservations
    .filter(
      (reservation) =>
        reservation.pharmacyId === pharmacyId &&
        reservation.medicineId === medicineId &&
        activeReservationStatuses.includes(reservation.status) &&
        new Date(reservation.expiresAt).getTime() > now,
    )
    .reduce((total, reservation) => total + reservation.quantity, 0);
  const reported = Math.max(
    0,
    currentListings.reduce((total, entry) => total + entry.quantity, 0) - held,
  );
  const freshStock = freshListings.reduce((total, entry) => total + entry.quantity, 0);
  const hasRecentUpdate = freshListings.length > 0;
  const confidence: StockConfidence = hasRecentUpdate
    ? "confirmed"
    : currentListings.length > 0
      ? "stale"
      : "unknown";
  const available = confidence === "confirmed" ? Math.max(0, freshStock - held) : 0;
  return {
    confidence,
    available,
    reported,
    updatedAt,
  };
}

function formatAge(value: string, now: number) {
  const updatedAt = new Date(value).getTime();
  if (!Number.isFinite(updatedAt)) return "unknown";
  const minutes = Math.max(0, Math.floor((now - updatedAt) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function availableInBatch(entry: InventoryEntry, data: DemoData, now: number) {
  if (new Date(`${entry.expiryDate}T23:59:59`).getTime() < now) return 0;
  const held = data.reservations
    .filter(
      (reservation) =>
        reservation.pharmacyId === entry.pharmacyId &&
        reservation.medicineId === entry.medicineId &&
        activeReservationStatuses.includes(reservation.status) &&
        new Date(reservation.expiresAt).getTime() > now,
    )
    .reduce((total, reservation) => total + reservation.quantity, 0);
  const batches = data.inventory
    .filter(
      (item) =>
        item.pharmacyId === entry.pharmacyId &&
        item.medicineId === entry.medicineId &&
        new Date(`${item.expiryDate}T23:59:59`).getTime() >= now,
    )
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate) || a.id.localeCompare(b.id));
  let unitsHeld = held;
  for (const batch of batches) {
    const available = Math.max(0, batch.quantity - Math.min(batch.quantity, unitsHeld));
    if (batch.id === entry.id) return available;
    unitsHeld = Math.max(0, unitsHeld - batch.quantity);
  }
  return 0;
}

function lowestPricedBatch(pharmacyId: number, medicineId: number, data: DemoData, now: number) {
  return data.inventory
    .filter(
      (item) =>
        item.pharmacyId === pharmacyId &&
        item.medicineId === medicineId &&
        new Date(`${item.expiryDate}T23:59:59`).getTime() >= now &&
        hasFreshInventoryUpdate(item, now),
    )
    .sort((a, b) => a.price - b.price)[0];
}

function lowestDemoPrice(medicineId: number, data: DemoData, now: number) {
  const prices = data.inventory
    .filter(
      (entry) =>
        entry.medicineId === medicineId &&
        new Date(`${entry.expiryDate}T23:59:59`).getTime() >= now &&
        hasFreshInventoryUpdate(entry, now),
    )
    .map((entry) => entry.price);
  return prices.length ? Math.min(...prices) : null;
}

function makeReservationId() {
  const suffix =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `MN-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${suffix}`;
}

function App() {
  const [loaded] = useState(loadDemoData);
  const [data, setData] = useState(loaded.data);
  const [storageNotice, setStorageNotice] = useState(loaded.error);
  const [view, setView] = useState<"patient" | "pharmacy">("patient");
  const [workspaceTab, setWorkspaceTab] = useState<"overview" | "inventory" | "reservations" | "analytics">("overview");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [availabilityMedicineId, setAvailabilityMedicineId] = useState(1);
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [pharmacyDetails, setPharmacyDetails] = useState<Pharmacy | null>(null);
  const [radius, setRadius] = useState("5");
  const [locationSearch, setLocationSearch] = useState("Gandhinagar");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [openOnly, setOpenOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"nearest" | "price" | "stock">("nearest");
  const [pharmacyDisplay, setPharmacyDisplay] = useState<"list" | "map">("list");
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareMessage, setCompareMessage] = useState("");
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState<Reservation | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [reservationMessage, setReservationMessage] = useState("");
  const [activePharmacyId, setActivePharmacyId] = useState(1);
  const [inventorySearch, setInventorySearch] = useState("");
  const [inventoryFilter, setInventoryFilter] = useState("all");
  const [inventorySort, setInventorySort] = useState("name");
  const [inventoryFormOpen, setInventoryFormOpen] = useState(false);
  const [editingInventory, setEditingInventory] = useState<InventoryEntry | null>(null);
  const [inventoryMedicineId, setInventoryMedicineId] = useState(1);
  const [inventoryQuantity, setInventoryQuantity] = useState("10");
  const [inventoryPrice, setInventoryPrice] = useState("30");
  const [inventoryBatch, setInventoryBatch] = useState("");
  const [inventoryExpiry, setInventoryExpiry] = useState("");
  const [inventoryMessage, setInventoryMessage] = useState("");
  const [reservationFilter, setReservationFilter] = useState("all");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(data));
        if (!loaded.error) setStorageNotice("");
      } catch {
        setStorageNotice("Changes could not be saved in this browser. Check local storage permissions.");
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [data, loaded.error]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      setData((current) => {
        let changed = false;
        const reservations = current.reservations.map((reservation) => {
          if (
            activeReservationStatuses.includes(reservation.status) &&
            new Date(reservation.expiresAt).getTime() <= currentTime
          ) {
            changed = true;
            return { ...reservation, status: "Expired" as const };
          }
          return reservation;
        });
        return changed ? { ...current, reservations } : current;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedAvailabilityMedicine =
    medicines.find((medicine) => medicine.id === availabilityMedicineId) ?? medicines[0];
  const selectedPharmacyAvailability = selectedPharmacy
    ? getPharmacyAvailability(selectedPharmacy.id, availabilityMedicineId, data, now)
    : null;
  const activePharmacy =
    pharmacies.find((pharmacy) => pharmacy.id === activePharmacyId) ?? pharmacies[0];

  const filteredMedicines = useMemo(() => {
    const term = search.trim().toLowerCase();
    return medicines.filter((medicine) => {
      const searchable = [
        medicine.name,
        medicine.generic,
        medicine.activeIngredient,
        medicine.manufacturer,
        medicine.category,
        medicine.form,
        medicine.strength,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!term || searchable.includes(term)) &&
        (category === "All" || medicine.category === category)
      );
    });
  }, [search, category]);

  const suggestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return [];
    return medicines
      .filter((medicine) =>
        [
          medicine.name,
          medicine.generic,
          medicine.activeIngredient,
          medicine.manufacturer,
          medicine.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 4);
  }, [search]);

  const filteredPharmacies = useMemo(() => {
    const term = locationSearch.trim().toLowerCase();
    return pharmacies
      .map((pharmacy) => ({
        pharmacy,
        availability: getPharmacyAvailability(
          pharmacy.id,
          availabilityMedicineId,
          data,
          now,
        ),
        item: lowestPricedBatch(pharmacy.id, availabilityMedicineId, data, now),
      }))
      .filter(({ pharmacy, availability }) => {
        const matchesLocation =
          !term ||
          `${pharmacy.city} ${pharmacy.locality} ${pharmacy.pincode} ${pharmacy.address}`
            .toLowerCase()
            .includes(term);
        return (
          matchesLocation &&
          pharmacy.distance <= Number(radius) &&
          (!inStockOnly ||
            (availability.confidence === "confirmed" && availability.available > 0)) &&
          (!openOnly || pharmacy.demoOpen)
        );
      })
      .sort((a, b) => {
        if (sortBy === "stock") return b.availability.available - a.availability.available;
        if (sortBy === "price") return (a.item?.price ?? Infinity) - (b.item?.price ?? Infinity);
        return a.pharmacy.distance - b.pharmacy.distance;
      });
  }, [
    locationSearch,
    radius,
    inStockOnly,
    openOnly,
    sortBy,
    availabilityMedicineId,
    data,
    now,
  ]);

  const allPharmacyInventory = useMemo(
    () => data.inventory.filter((entry) => entry.pharmacyId === activePharmacyId),
    [data.inventory, activePharmacyId],
  );
  const pharmacyInventory = useMemo(() => {
    const term = inventorySearch.trim().toLowerCase();
    const expiringCutoff = new Date();
    expiringCutoff.setDate(expiringCutoff.getDate() + 60);
    return allPharmacyInventory
      .filter((entry) => {
        const medicine = medicines.find((item) => item.id === entry.medicineId);
        const matchesSearch =
          !term ||
          `${medicine?.name ?? ""} ${medicine?.generic ?? ""} ${entry.batchNumber}`
            .toLowerCase()
            .includes(term);
        const matchesFilter =
          inventoryFilter === "all" ||
          (inventoryFilter === "low" &&
            availableQuantity(activePharmacyId, entry.medicineId, data, now) <= 5) ||
          (inventoryFilter === "expiring" &&
            new Date(`${entry.expiryDate}T23:59:59`).getTime() <= expiringCutoff.getTime());
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (inventorySort === "quantity") return a.quantity - b.quantity;
        if (inventorySort === "expiry") return a.expiryDate.localeCompare(b.expiryDate);
        return (medicines.find((item) => item.id === a.medicineId)?.name ?? "").localeCompare(
          medicines.find((item) => item.id === b.medicineId)?.name ?? "",
        );
      });
  }, [allPharmacyInventory, data, activePharmacyId, inventorySearch, inventoryFilter, inventorySort, now]);

  const activeReservations = data.reservations.filter(
    (reservation) =>
      reservation.pharmacyId === activePharmacyId &&
      activeReservationStatuses.includes(reservation.status),
  );
  const pharmacyReservationHistory = data.reservations.filter(
    (reservation) => reservation.pharmacyId === activePharmacyId,
  );
  const pharmacyStockEventCount = data.stockEvents.filter(
    (event) => event.pharmacyId === activePharmacyId,
  ).length;
  const lowStockMedicineIds = [...new Set(allPharmacyInventory.map((entry) => entry.medicineId))]
    .filter((medicineId) => availableQuantity(activePharmacyId, medicineId, data, now) <= 5);
  const staleMedicineCount = [...new Set(allPharmacyInventory.map((entry) => entry.medicineId))]
    .filter(
      (medicineId) =>
        getPharmacyAvailability(activePharmacyId, medicineId, data, now).confidence === "stale",
    ).length;
  const lowStockCount = lowStockMedicineIds.length;
  const lowStockEntries = allPharmacyInventory.filter(
    (entry, index, entries) =>
      lowStockMedicineIds.includes(entry.medicineId) &&
      entries.findIndex((item) => item.medicineId === entry.medicineId) === index,
  );
  const expiringCount = allPharmacyInventory.filter((entry) => {
    const daysLeft =
      (new Date(`${entry.expiryDate}T23:59:59`).getTime() - now) / 86_400_000;
    return daysLeft <= 60;
  }).length;
  const filteredReservations = data.reservations
    .filter((reservation) => reservation.pharmacyId === activePharmacyId)
    .filter((reservation) => reservationFilter === "all" || reservation.status === reservationFilter)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const mostSearched = useMemo(() => {
    const counts = new Map<number, number>();
    data.searches.forEach((event) => {
      if (event.medicineId !== null) {
        counts.set(event.medicineId, (counts.get(event.medicineId) ?? 0) + 1);
      }
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([medicineId, count]) => ({
        medicine: medicines.find((medicine) => medicine.id === medicineId)!,
        count,
      }));
  }, [data.searches]);

  const unavailableSearches = useMemo(() => {
    const counts = new Map<string, number>();
    data.searches
      .filter((event) => event.medicineId !== null && !event.available)
      .forEach((event) => counts.set(event.query, (counts.get(event.query) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [data.searches]);

  const trendDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date();
      day.setDate(day.getDate() - (6 - index));
      const start = new Date(day);
      start.setHours(0, 0, 0, 0);
      const end = new Date(day);
      end.setHours(23, 59, 59, 999);
      return {
        label: day.toLocaleDateString("en", { weekday: "short" }),
        searches: data.searches.filter((event) => {
          const created = new Date(event.createdAt).getTime();
          return created >= start.getTime() && created <= end.getTime();
        }).length,
        reservations: data.reservations.filter((reservation) => {
          const created = new Date(reservation.createdAt).getTime();
          return (
            reservation.pharmacyId === activePharmacyId &&
            created >= start.getTime() &&
            created <= end.getTime()
          );
        }).length,
        stockMovement: data.stockEvents
          .filter((event) => {
            const created = new Date(event.createdAt).getTime();
            return (
              event.pharmacyId === activePharmacyId &&
              created >= start.getTime() &&
              created <= end.getTime()
            );
          })
          .reduce((total, event) => total + event.delta, 0),
      };
    });
  }, [data.searches, data.reservations, data.stockEvents, activePharmacyId]);

  function recordSearch(query: string) {
    const term = query.trim().toLowerCase();
    if (!term) return;
    const match =
      medicines.find((medicine) =>
        [
          medicine.name,
          medicine.generic,
          medicine.activeIngredient,
          medicine.manufacturer,
          medicine.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term),
      ) ?? null;
    const available = match
      ? pharmacies.some((pharmacy) => {
          const availability = getPharmacyAvailability(pharmacy.id, match.id, data, now);
          return availability.confidence === "confirmed" && availability.available > 0;
        })
      : false;
    setData((current) => ({
      ...current,
      searches: [
        ...current.searches,
        {
          medicineId: match?.id ?? null,
          query: match?.name ?? query.trim(),
          available,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  }

  function chooseSuggestion(medicine: Medicine) {
    setSearch(medicine.name);
    setAvailabilityMedicineId(medicine.id);
    recordSearch(medicine.name);
  }

  function toggleCompare(medicineId: number) {
    setCompareMessage("");
    setCompareIds((current) => {
      if (current.includes(medicineId)) return current.filter((id) => id !== medicineId);
      if (current.length >= 2) {
        setCompareMessage("Choose up to two medicines to compare.");
        return current;
      }
      return [...current, medicineId];
    });
  }

  function openReservation(pharmacy: Pharmacy) {
    setSelectedPharmacy(pharmacy);
    setReservationSuccess(null);
    setReservationMessage("");
    setCustomerName("");
    setCustomerPhone("");
    setQuantity(1);
    setReservationOpen(true);
  }

  function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedPharmacy || !selectedAvailabilityMedicine) return;
    if (!/^[0-9]{8,15}$/.test(customerPhone.replace(/^\+/, ""))) {
      setReservationMessage("Enter a phone number with 8–15 digits and an optional leading +.");
      return;
    }
    const availability = getPharmacyAvailability(
      selectedPharmacy.id,
      selectedAvailabilityMedicine.id,
      data,
      Date.now(),
    );
    if (availability.confidence !== "confirmed") {
      setReservationMessage(
        "This listing is not recently confirmed. Call the pharmacy or wait for a fresh inventory update before requesting a hold.",
      );
      return;
    }
    if (quantity < 1 || quantity > availability.available) {
      setReservationMessage(`Only ${availability.available} recently confirmed unit(s) are available to request.`);
      return;
    }
    const createdAt = new Date();
    const reservation: Reservation = {
      id: makeReservationId(),
      pharmacyId: selectedPharmacy.id,
      medicineId: selectedAvailabilityMedicine.id,
      quantity,
      status: "Pending",
      createdAt: createdAt.toISOString(),
      expiresAt: new Date(createdAt.getTime() + 30 * 60 * 1000).toISOString(),
    };
    setData((current) => ({
      ...current,
      reservations: [reservation, ...current.reservations],
    }));
    setReservationSuccess(reservation);
    setReservationMessage("");
  }

  function closeReservation() {
    setReservationOpen(false);
    setSelectedPharmacy(null);
    setReservationSuccess(null);
    setReservationMessage("");
  }

  function cancelReservation(reservationId: string) {
    setData((current) => ({
      ...current,
      reservations: current.reservations.map((reservation) =>
        reservation.id === reservationId &&
        activeReservationStatuses.includes(reservation.status)
          ? { ...reservation, status: "Cancelled" }
          : reservation,
      ),
    }));
  }

  function updateReservationStatus(reservation: Reservation, status: ReservationStatus) {
    if (!activeReservationStatuses.includes(reservation.status)) return;
    const stockDeductions = new Map<string, number>();
    if (status === "Collected") {
      let remaining = reservation.quantity;
      const batches = data.inventory
        .filter(
          (entry) =>
            entry.pharmacyId === reservation.pharmacyId &&
            entry.medicineId === reservation.medicineId &&
            new Date(`${entry.expiryDate}T23:59:59`).getTime() >= Date.now(),
        )
        .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate) || a.id.localeCompare(b.id));
      for (const batch of batches) {
        const deduction = Math.min(batch.quantity, remaining);
        if (deduction > 0) stockDeductions.set(batch.id, deduction);
        remaining -= deduction;
        if (remaining === 0) break;
      }
      if (remaining > 0) {
        setInventoryMessage("Unable to mark collected: the inventory quantity is lower than this hold.");
        setWorkspaceTab("inventory");
        return;
      }
    }
    setData((current) => ({
      ...current,
      inventory:
        status === "Collected"
          ? current.inventory.map((entry) => {
              const deduction = stockDeductions.get(entry.id);
              return deduction
                ? {
                    ...entry,
                    quantity: entry.quantity - deduction,
                    updatedAt: new Date().toISOString(),
                  }
                : entry;
            })
          : current.inventory,
      stockEvents:
        status === "Collected"
          ? [
              ...current.stockEvents,
              {
                pharmacyId: reservation.pharmacyId,
                medicineId: reservation.medicineId,
                delta: -reservation.quantity,
                createdAt: new Date().toISOString(),
              },
            ]
          : current.stockEvents,
      reservations: current.reservations.map((entry) =>
        entry.id === reservation.id ? { ...entry, status } : entry,
      ),
    }));
    setInventoryMessage("");
  }

  function openInventoryForm(entry?: InventoryEntry) {
    setEditingInventory(entry ?? null);
    setInventoryMedicineId(entry?.medicineId ?? medicines[0].id);
    setInventoryQuantity(String(entry?.quantity ?? 10));
    setInventoryPrice(String(entry?.price ?? 30));
    setInventoryBatch(entry?.batchNumber ?? "");
    setInventoryExpiry(entry?.expiryDate ?? "");
    setInventoryMessage("");
    setInventoryFormOpen(true);
  }

  function saveInventory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const quantityValue = Number(inventoryQuantity);
    const priceValue = Number(inventoryPrice);
    if (!Number.isInteger(quantityValue) || quantityValue < 0 || !Number.isFinite(priceValue) || priceValue < 0) {
      setInventoryMessage("Enter a whole-number quantity and a valid non-negative price.");
      return;
    }
    const reserved = activeReservations
      .filter((reservation) => reservation.medicineId === inventoryMedicineId)
      .reduce((total, reservation) => total + reservation.quantity, 0);
    const otherBatchQuantity = data.inventory
      .filter(
        (entry) =>
          entry.pharmacyId === activePharmacyId &&
          entry.medicineId === inventoryMedicineId &&
          entry.id !== editingInventory?.id,
      )
      .reduce((total, entry) => total + entry.quantity, 0);
    if (otherBatchQuantity + quantityValue < reserved) {
      setInventoryMessage(`Quantity cannot be lower than ${reserved} unit(s) currently held by active reservations.`);
      return;
    }
    const entry: InventoryEntry = {
      id: editingInventory?.id ?? `inv-${makeReservationId()}`,
      pharmacyId: activePharmacyId,
      medicineId: inventoryMedicineId,
      quantity: quantityValue,
      price: priceValue,
      batchNumber: inventoryBatch.trim(),
      expiryDate: inventoryExpiry,
      updatedAt: new Date().toISOString(),
    };
    const stockDelta = quantityValue - (editingInventory?.quantity ?? 0);
    setData((current) => ({
      ...current,
      inventory: editingInventory
        ? current.inventory.map((item) => (item.id === editingInventory.id ? entry : item))
        : [...current.inventory, entry],
      stockEvents:
        stockDelta === 0
          ? current.stockEvents
          : [
              ...current.stockEvents,
              {
                pharmacyId: activePharmacyId,
                medicineId: inventoryMedicineId,
                delta: stockDelta,
                createdAt: entry.updatedAt,
              },
            ],
    }));
    setInventoryFormOpen(false);
    setInventoryMessage(
      `${medicines.find((medicine) => medicine.id === inventoryMedicineId)?.name ?? "Medicine"} inventory ${editingInventory ? "updated" : "added"} in this browser.`,
    );
  }

  function deleteInventory(entry: InventoryEntry) {
    const heldUnits = activeReservations
      .filter((reservation) => reservation.medicineId === entry.medicineId)
      .reduce((total, reservation) => total + reservation.quantity, 0);
    const remainingStock = data.inventory
      .filter(
        (item) =>
          item.pharmacyId === entry.pharmacyId &&
          item.medicineId === entry.medicineId &&
          item.id !== entry.id,
      )
      .reduce((total, item) => total + item.quantity, 0);
    if (remainingStock < heldUnits) {
      setInventoryMessage(`This batch cannot be removed: remaining stock would be lower than ${heldUnits} active reservation hold(s).`);
      return;
    }
    setData((current) => ({
      ...current,
      inventory: current.inventory.filter((item) => item.id !== entry.id),
      stockEvents: [
        ...current.stockEvents,
        {
          pharmacyId: entry.pharmacyId,
          medicineId: entry.medicineId,
          delta: -entry.quantity,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
    setInventoryMessage(`${medicines.find((medicine) => medicine.id === entry.medicineId)?.name ?? "Item"} removed from demo inventory.`);
  }

  function statusOptions(status: ReservationStatus): ReservationStatus[] {
    if (status === "Pending") return ["Pending", "Confirmed", "Rejected", "Cancelled"];
    if (status === "Confirmed") return ["Confirmed", "Rejected", "Ready for Pickup", "Cancelled"];
    if (status === "Ready for Pickup") return ["Ready for Pickup", "Collected", "Cancelled"];
    return [status];
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href={view === "patient" ? "#home" : "#workspace"} aria-label="Mednear home">
          <span className="brand-mark">✚</span>
          <span>mednear<span className="brand-period">.</span></span>
        </a>
        {view === "patient" ? (
          <>
            <nav className="main-nav" aria-label="Patient navigation">
              <a href="#discover">Discover</a>
              <a href="#pharmacies">Pharmacies</a>
              <a href="#my-reservations">My requests</a>
            </nav>
            <button className="header-cta" onClick={() => { setView("pharmacy"); setWorkspaceTab("overview"); }}>
              Pharmacy workspace <span>↗</span>
            </button>
          </>
        ) : (
          <>
            <nav className="main-nav workspace-nav" aria-label="Pharmacy workspace navigation">
              {(["overview", "inventory", "reservations", "analytics"] as const).map((tab) => (
                <button
                  key={tab}
                  className={workspaceTab === tab ? "workspace-nav-active" : ""}
                  onClick={() => setWorkspaceTab(tab)}
                >
                  {tab === "overview" ? "Overview" : tab === "inventory" ? "Inventory" : tab === "reservations" ? "Reservations" : "Analytics"}
                </button>
              ))}
            </nav>
            <button className="header-cta" onClick={() => setView("patient")}>
              Patient discovery <span>↗</span>
            </button>
          </>
        )}
      </header>

      {storageNotice && <div className="storage-notice" role="status">{storageNotice}</div>}

      {view === "patient" ? (
        <main>
          <section className="hero-section" id="home">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> A LOCAL MEDICINE DISCOVERY PLATFORM</div>
              <h1>Healthcare access,<br /><em>closer to home.</em></h1>
              <p className="hero-description">
                Explore medicine listings, check sample local stock and choose what to do next. Pharmacy details and holds here are demo data.
              </p>
              <div className="hero-search">
                <span className="search-icon">⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => { if (event.key === "Enter") recordSearch(search); }}
                  placeholder="Search brand, ingredient or manufacturer..."
                  aria-label="Search medicines"
                />
                <button className="search-button" onClick={() => { recordSearch(search); document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" }); }}>Search medicines</button>
              </div>
              {suggestions.length > 0 && (
                <div className="suggestion-list hero-suggestions" aria-label="Medicine suggestions">
                  {suggestions.map((medicine) => (
                    <button key={medicine.id} onClick={() => chooseSuggestion(medicine)}>
                      <strong>{medicine.name}</strong><span>{medicine.generic} · {medicine.category}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="quick-searches">
                <span>TRY:</span>
                {["Dolo 650", "Paracetamol", "Allergy", "Antibiotic"].map((term) => (
                  <button key={term} onClick={() => { setSearch(term); recordSearch(term); }}>{term}</button>
                ))}
              </div>
              <div className="hero-stats">
                <div><strong>{String(medicines.length).padStart(2, "0")}</strong><span>sample medicines</span></div>
                <div><strong>{String(pharmacies.length).padStart(2, "0")}</strong><span>sample pharmacies</span></div>
                <div><strong>{data.reservations.length.toString().padStart(2, "0")}</strong><span>demo requests</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
              <div className="hero-visual-card">
                <div className="visual-card-top"><span className="mini-label">MEDNEAR / DISCOVERY</span><span className="live-pill"><i /> DEMO DATA</span></div>
                <div className="medicine-art"><div className="art-cross">✚</div><div className="art-capsule"><span /><span /></div><div className="art-leaf">✳</div></div>
                <div className="visual-card-bottom"><div><span className="mini-label">A CLEARER WAY TO FIND</span><h3>What you need.<br /><em>Near you.</em></h3></div><span className="visual-arrow">↗</span></div>
              </div>
              <div className="floating-note note-top"><span className="note-icon">⌖</span><div><strong>Local discovery</strong><small>Explore sample availability</small></div></div>
              <div className="floating-note note-bottom"><span className="note-icon green-note">✓</span><div><strong>Your choice</strong><small>Visit or request a demo hold</small></div></div>
              <span className="visual-caption">DISCOVER · COMPARE · COLLECT</span>
            </div>
          </section>

          <section className="intro-strip">
            <div className="intro-heading"><span className="eyebrow">A MORE CONNECTED EXPERIENCE</span><h2>Know what's<br /><em>nearby.</em></h2></div>
            <div className="intro-step"><span>01</span><div><strong>Understand</strong><p>Review unverified demo catalogue information.</p></div></div>
            <div className="intro-step"><span>02</span><div><strong>Discover</strong><p>Compare pharmacy listings and sample stock.</p></div></div>
            <div className="intro-step"><span>03</span><div><strong>Choose</strong><p>Visit or request a simulated 30-minute hold.</p></div></div>
          </section>

          <section className="directory-section section-pad" id="discover">
            <div className="section-heading">
              <div><span className="eyebrow">THE MEDICINE DIRECTORY · DEMO DATA</span><h2>Find the right <em>information.</em></h2><p>Search brand, generic name, ingredient, manufacturer or filter by category.</p></div>
              <div className="result-count"><strong>{filteredMedicines.length.toString().padStart(2, "0")}</strong><span>results found</span></div>
            </div>
            <div className="directory-tools">
              <div className="directory-search">
                <span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") recordSearch(search); }} placeholder="Search medicines, ingredients or manufacturers..." aria-label="Filter medicines" />
                {search && <button onClick={() => setSearch("")}>Clear</button>}
              </div>
              {suggestions.length > 0 && (
                <div className="suggestion-list directory-suggestions">
                  {suggestions.map((medicine) => <button key={medicine.id} onClick={() => chooseSuggestion(medicine)}><strong>{medicine.name}</strong><span>{medicine.activeIngredient} · {medicine.manufacturer}</span></button>)}
                </div>
              )}
              <div className="category-list">
                {categories.map((item) => <button key={item} className={category === item ? "category-chip active" : "category-chip"} onClick={() => setCategory(item)}>{item}</button>)}
              </div>
            </div>
            <div className="medicine-grid">
              {filteredMedicines.map((medicine, index) => {
                const checked = compareIds.includes(medicine.id);
                return (
                  <article className="medicine-card" key={medicine.id}>
                    <div className="medicine-card-top"><span className="medicine-symbol">✚</span><span className="medicine-number">{String(index + 1).padStart(2, "0")}</span></div>
                    <span className="medicine-category">{medicine.category}</span>
                    <h3>{medicine.name}</h3>
                    <p className="generic-name">{medicine.generic}</p>
                    <div className="medicine-meta"><span>{medicine.form}</span><span>{medicine.strength}</span></div>
                    <div className="medicine-card-bottom">
                      <div><small>LOWEST DEMO PRICE</small><strong>{lowestDemoPrice(medicine.id, data, now) === null ? "—" : `₹${lowestDemoPrice(medicine.id, data, now)}`}</strong></div>
                      <button onClick={() => setSelectedMedicine(medicine)} aria-label={`View ${medicine.name} details`}>↗</button>
                    </div>
                    <label className="compare-check"><input type="checkbox" checked={checked} onChange={() => toggleCompare(medicine.id)} /> Compare</label>
                  </article>
                );
              })}
              {filteredMedicines.length === 0 && <div className="empty-state"><span>⌕</span><h3>No medicines found</h3><p>Try a different spelling, ingredient or category.</p><button className="outline-button" onClick={() => { setSearch(""); setCategory("All"); }}>Clear filters</button></div>}
            </div>
            {compareMessage && <p className="inline-error" role="alert">{compareMessage}</p>}
            {compareIds.length > 0 && (
              <section className="compare-panel" aria-label="Medicine comparison">
                <div className="compare-heading"><div><span className="eyebrow">SIDE-BY-SIDE · DEMO LISTINGS</span><h3>Compare medicines</h3></div><button className="text-button" onClick={() => setCompareIds([])}>Clear comparison</button></div>
                <div className="compare-table">
                  <div className="compare-row compare-header"><span>Details</span>{compareIds.map((id) => <strong key={id}>{medicines.find((medicine) => medicine.id === id)?.name}</strong>)}</div>
                  {[
                    ["Generic", (medicine: Medicine) => medicine.generic],
                    ["Active ingredient", (medicine: Medicine) => medicine.activeIngredient],
                    ["Strength", (medicine: Medicine) => medicine.strength],
                    ["Dosage form", (medicine: Medicine) => medicine.form],
                    ["Manufacturer", (medicine: Medicine) => medicine.manufacturer],
                    ["Lowest sample price", (medicine: Medicine) => {
                      const price = lowestDemoPrice(medicine.id, data, now);
                      return price === null ? "No demo listing" : `₹${price}`;
                    }],
                    ["Prescription info", (medicine: Medicine) => medicine.prescription],
                  ].map(([label, getter]) => (
                    <div className="compare-row" key={label as string}><span>{label as string}</span>{compareIds.map((id) => { const medicine = medicines.find((item) => item.id === id)!; return <span key={id}>{(getter as (item: Medicine) => string)(medicine)}</span>; })}</div>
                  ))}
                </div>
                <p className="demo-disclaimer">Comparison is informational only. Catalogue data is unverified; this is not a recommendation to substitute or change a prescribed medicine.</p>
              </section>
            )}
            <p className="demo-disclaimer">All medicine names, catalogue details and prices are sample data and unverified. Do not use these entries to make medical decisions or substitute a prescribed medicine. Check official packaging and consult a qualified healthcare professional.</p>
          </section>

          <section className="pharmacy-section section-pad" id="pharmacies">
            <div className="section-heading pharmacy-heading">
              <div><span className="eyebrow">LOCAL PHARMACY DISCOVERY · DEMO LISTINGS</span><h2>Find it around <em>you.</em></h2><p>Check stock confidence before you travel. Recent edits reflect demo inventory, not live pharmacy confirmation.</p></div>
              <div className="location-badge"><span>⌖</span><div><small>DEMO AREA · NO GPS</small><strong>Gandhinagar, Gujarat</strong></div></div>
            </div>
            <div className="pharmacy-controls pharmacy-controls-extended">
              <label>MEDICINE<select value={availabilityMedicineId} onChange={(event) => setAvailabilityMedicineId(Number(event.target.value))}>{medicines.map((medicine) => <option key={medicine.id} value={medicine.id}>{medicine.name}</option>)}</select></label>
              <label>CITY, LOCALITY OR PIN<input value={locationSearch} onChange={(event) => setLocationSearch(event.target.value)} placeholder="e.g. Kudasan or 382021" /></label>
              <label>RADIUS<select value={radius} onChange={(event) => setRadius(event.target.value)}><option value="1">Within 1 km</option><option value="3">Within 3 km</option><option value="5">Within 5 km</option><option value="10">Within 10 km</option></select></label>
              <label>SORT BY<select value={sortBy} onChange={(event) => setSortBy(event.target.value as typeof sortBy)}><option value="nearest">Nearest first</option><option value="price">Lowest price</option><option value="stock">Most available</option></select></label>
              <label className="stock-toggle"><input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} /><span className="toggle-track" />Recently confirmed only</label>
              <label className="stock-toggle"><input type="checkbox" checked={openOnly} onChange={(event) => setOpenOnly(event.target.checked)} /><span className="toggle-track" />Demo hours open</label>
              <span className="pharmacy-result-count">{filteredPharmacies.length} locations</span>
            </div>
            <div className="view-switch"><button className={pharmacyDisplay === "list" ? "active" : ""} onClick={() => setPharmacyDisplay("list")}>List view</button><button className={pharmacyDisplay === "map" ? "active" : ""} onClick={() => setPharmacyDisplay("map")}>Illustrative area view</button><span>Not connected to live maps or GPS</span></div>
            <div className="confidence-legend" aria-label="Stock confidence guide">
              <strong>How to read stock confidence</strong>
              <span><i className="confidence-dot confirmed" /> Confirmed · pharmacy demo inventory updated within 4 hours; not a real confirmation</span>
              <span><i className="confidence-dot stale" /> Stale · listing is older than 4 hours; call to verify before travelling</span>
              <span><i className="confidence-dot unknown" /> Unknown · no current, unexpired inventory listing for this medicine</span>
            </div>
            {pharmacyDisplay === "map" ? (
              <div className="map-view-layout">
                <aside className="map-card">
                  <div className="map-topline"><span>AREA OVERVIEW</span><span className="map-demo-tag">ILLUSTRATIVE · NOT TO SCALE</span></div>
                  <div className="map-art"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-block block-one" /><div className="map-block block-two" /><div className="map-block block-three" /><div className="map-block block-four" /><span className="map-pin pin-one">✚</span><span className="map-pin pin-two">✚</span><span className="map-pin pin-three">✚</span><span className="map-you">AREA</span></div>
                  <p>This schematic is illustrative only; it does not show real coordinates, current traffic or your location.</p>
                </aside>
                <PharmacyResults rows={filteredPharmacies} medicine={selectedAvailabilityMedicine} now={now} onReserve={openReservation} onDetails={setPharmacyDetails} />
              </div>
            ) : (
              <PharmacyResults rows={filteredPharmacies} medicine={selectedAvailabilityMedicine} now={now} onReserve={openReservation} onDetails={setPharmacyDetails} />
            )}
            {filteredPharmacies.length === 0 && <div className="empty-state"><h3>No pharmacies match these filters</h3><p>Try another city, locality or PIN code, or broaden your radius.</p><button className="outline-button" onClick={() => { setLocationSearch(""); setRadius("10"); setInStockOnly(false); setOpenOnly(false); }}>Reset pharmacy filters</button></div>}
          </section>

          <section className="patient-reservations section-pad" id="my-reservations">
            <div className="section-heading"><div><span className="eyebrow">YOUR DEMO REQUESTS</span><h2>Reservation <em>tracking.</em></h2><p>Requests are simulated in this browser and are not sent to a pharmacy.</p></div><span className="demo-badge">LOCAL DEMO DATA</span></div>
            {data.reservations.length === 0 ? <div className="empty-state"><h3>No requests yet</h3><p>Choose an in-stock pharmacy and request a 30-minute demo hold to see tracking here.</p><a className="outline-button" href="#pharmacies">Explore pharmacies</a></div> : (
              <div className="reservation-list">
                {data.reservations.map((reservation) => <ReservationCard key={reservation.id} reservation={reservation} now={now} onCancel={cancelReservation} />)}
              </div>
            )}
          </section>

          <section className="how-section section-pad" id="how-it-works">
            <div className="section-heading"><div><span className="eyebrow">A SIMPLER PICKUP JOURNEY</span><h2>From search to <em>collection.</em></h2></div><p className="heading-side-note">A clear journey for patients and caregivers, with local pharmacies at the centre.</p></div>
            <div className="journey-grid">{[["01", "Search", "Find a medicine by brand, generic name, ingredient or manufacturer."], ["02", "Understand", "Review clearly labelled, unverified medicine information."], ["03", "Compare", "Check nearby listings, price and stock confidence."], ["04", "Request", "Ask for a simulated 30-minute hold from recently updated demo stock."], ["05", "Track", "Follow the request status here; pharmacy updates are local demo actions."]].map(([number, title, description]) => <div className="journey-card" key={number}><span>{number}</span><div className="journey-line" /><h3>{title}</h3><p>{description}</p></div>)}</div>
          </section>
          <section className="closing-section"><span className="eyebrow">MEDNEAR · A CONCEPT PROTOTYPE</span><h2>Better access begins<br />with <em>clearer information.</em></h2><p>Demo data only · Not a medical service · Not connected to pharmacies</p><a href="#discover" className="closing-button">Explore medicines <span>↗</span></a></section>
        </main>
      ) : (
        <main className="workspace-main" id="workspace">
          <section className="workspace-heading">
            <div><span className="eyebrow">MEDNEAR BUSINESS · LOCAL DEMO WORKSPACE</span><h1>{workspaceTab === "overview" ? "Pharmacy overview." : workspaceTab === "inventory" ? "Inventory management." : workspaceTab === "reservations" ? "Reservation desk." : "Business analytics."}</h1><p>Sample data stored in this browser. No real pharmacy account or backend is connected.</p></div>
            <label className="workspace-pharmacy-select">DEMO PHARMACY<select value={activePharmacyId} onChange={(event) => setActivePharmacyId(Number(event.target.value))}>{pharmacies.map((pharmacy) => <option key={pharmacy.id} value={pharmacy.id}>{pharmacy.name}</option>)}</select></label>
          </section>
          <nav className="workspace-tabs" aria-label="Pharmacy sections">
            {(["overview", "inventory", "reservations", "analytics"] as const).map((tab) => <button key={tab} className={workspaceTab === tab ? "active" : ""} onClick={() => setWorkspaceTab(tab)}>{tab === "overview" ? "Overview" : tab === "inventory" ? "Inventory" : tab === "reservations" ? `Reservations (${activeReservations.length})` : "Analytics"}</button>)}
          </nav>

          {workspaceTab === "overview" && (
            <section className="dashboard-content">
              <div className="metric-grid">
                <MetricCard label="Inventory items" value={allPharmacyInventory.length} detail="Tracked batch lines" icon="▤" />
                <MetricCard label="Low stock" value={lowStockCount} detail="5 or fewer available" icon="!" tone={lowStockCount ? "warning" : ""} />
                <MetricCard label="Expired / expiring" value={expiringCount} detail="Past expiry or within 60 days" icon="◷" tone={expiringCount ? "warning" : ""} />
                <MetricCard label="Active reservations" value={activeReservations.length} detail="Held or awaiting pickup" icon="⌑" />
              </div>
              <section className="dashboard-panel confidence-insight">
                <div className="panel-heading"><div><span className="eyebrow">THE INFORMATION GAP</span><h2>Why patients may still need to call</h2></div><span className="demo-badge">Based on this browser's demo data</span></div>
                <div className="confidence-insight-copy">
                    <p><strong>{staleMedicineCount}</strong> medicine listing(s) at {activePharmacy.name} are older than four hours. Their stock is treated as stale, so patients cannot request a demo hold until inventory is updated.</p>
                  <p><strong>{data.searches.filter((event) => event.medicineId !== null && !event.available).length}</strong> tracked medicine search(es) across this browser found no recently confirmed sample stock. These searches are a demo signal, not regional demand data.</p>
                </div>
                <button className="text-button" onClick={() => setWorkspaceTab("inventory")}>Review stock freshness ↗</button>
              </section>
              <div className="dashboard-grid">
                <section className="dashboard-panel">
                  <div className="panel-heading"><div><span className="eyebrow">ACTION REQUIRED</span><h2>Inventory alerts</h2></div><button className="text-button" onClick={() => setWorkspaceTab("inventory")}>Manage inventory ↗</button></div>
                  {lowStockCount === 0 && expiringCount === 0 ? <div className="small-empty">No low-stock or expiring items in this pharmacy's current demo inventory.</div> : <div className="alert-list">{allPharmacyInventory.filter((entry) => {
                    const daysUntilExpiry = (new Date(`${entry.expiryDate}T23:59:59`).getTime() - now) / 86_400_000;
                    return (lowStockEntries.some((lowEntry) => lowEntry.id === entry.id)) || daysUntilExpiry <= 60;
                  }).map((entry) => <InventoryAlert key={entry.id} entry={entry} data={data} pharmacyId={activePharmacyId} now={now} />)}</div>}
                </section>
                <section className="dashboard-panel">
                  <div className="panel-heading"><div><span className="eyebrow">LATEST ACTIVITY</span><h2>Reservation requests</h2></div><button className="text-button" onClick={() => setWorkspaceTab("reservations")}>View all ↗</button></div>
                  {data.reservations.filter((reservation) => reservation.pharmacyId === activePharmacyId).length === 0 ? <div className="small-empty">No demo requests yet. Patient requests will appear here.</div> : <div className="compact-reservations">{data.reservations.filter((reservation) => reservation.pharmacyId === activePharmacyId).slice(0, 4).map((reservation) => <CompactReservation key={reservation.id} reservation={reservation} now={now} />)}</div>}
                </section>
              </div>
              <section className="dashboard-panel restock-panel">
                <div className="panel-heading"><div><span className="eyebrow">RESTOCK INSIGHT · FROM CURRENT STOCK</span><h2>What may need attention</h2></div><span className="demo-badge">Calculated from demo inventory</span></div>
                {lowStockEntries.length === 0 ? <div className="small-empty">No items currently meet the low-stock threshold (5 available or fewer).</div> : <div className="restock-list">{lowStockEntries.map((entry) => <div key={entry.id}><span>{medicines.find((medicine) => medicine.id === entry.medicineId)?.name}</span><strong>{availableQuantity(activePharmacyId, entry.medicineId, data, now)} available</strong><button className="outline-button" onClick={() => openInventoryForm(entry)}>Update stock</button></div>)}</div>}
              </section>
            </section>
          )}

          {workspaceTab === "inventory" && (
            <section className="dashboard-content">
              <div className="inventory-toolbar">
                <div><h2>Stock register</h2><p>Track each batch separately. Changes update patient-facing availability immediately.</p></div>
                <button className="primary-button" onClick={() => openInventoryForm()}>+ Add medicine</button>
              </div>
              <div className="inventory-filters">
                <label className="inventory-search">⌕<input value={inventorySearch} onChange={(event) => setInventorySearch(event.target.value)} placeholder="Search medicine or batch..." /></label>
                <label>SHOW<select value={inventoryFilter} onChange={(event) => setInventoryFilter(event.target.value)}><option value="all">All stock</option><option value="low">Low stock</option><option value="expiring">Expired or expiring ≤60 days</option></select></label>
                <label>SORT BY<select value={inventorySort} onChange={(event) => setInventorySort(event.target.value)}><option value="name">Medicine name</option><option value="quantity">Lowest quantity</option><option value="expiry">Nearest expiry</option></select></label>
                <span>{pharmacyInventory.length} item(s)</span>
              </div>
              {inventoryMessage && !inventoryFormOpen && <p className="inline-message" role="status">{inventoryMessage}</p>}
              {pharmacyInventory.length === 0 ? <div className="empty-state"><h3>No inventory items match</h3><p>Adjust your search or filters, or add a new medicine entry.</p><button className="outline-button" onClick={() => { setInventorySearch(""); setInventoryFilter("all"); }}>Clear filters</button></div> : (
                <div className="table-scroll"><table className="inventory-table"><thead><tr><th>Medicine</th><th>Available</th><th>Price</th><th>Batch</th><th>Expiry</th><th>Last updated</th><th>Actions</th></tr></thead><tbody>
                  {pharmacyInventory.map((entry) => {
                    const medicine = medicines.find((item) => item.id === entry.medicineId)!;
                    const available = availableInBatch(entry, data, now);
                    const low = availableQuantity(activePharmacyId, entry.medicineId, data, now) <= 5;
                    const expiring = (new Date(`${entry.expiryDate}T23:59:59`).getTime() - now) / 86_400_000 <= 60;
                    const fresh = hasFreshInventoryUpdate(entry, now);
                    return <tr key={entry.id}><td><strong>{medicine.name}</strong><small>{medicine.generic} · {medicine.strength}</small></td><td><span className={low ? "stock-pill low" : "stock-pill"}>{available} in batch</span>{entry.quantity !== available && <small>{entry.quantity - available} held from earliest expiry batches</small>}</td><td>₹{entry.price}</td><td>{entry.batchNumber}</td><td><span className={expiring ? "expiry-warning" : ""}>{new Date(`${entry.expiryDate}T00:00:00`).toLocaleDateString()}</span></td><td><span className={`inventory-freshness ${fresh ? "fresh" : "stale"}`}>{fresh ? "Fresh" : "Stale"}</span><small>{formatUpdated(entry.updatedAt)}</small></td><td className="table-actions"><button onClick={() => openInventoryForm(entry)}>Edit</button><button onClick={() => deleteInventory(entry)}>Delete</button></td></tr>;
                  })}
                </tbody></table></div>
              )}
            </section>
          )}

          {workspaceTab === "reservations" && (
            <section className="dashboard-content">
              <div className="inventory-toolbar"><div><h2>Reservation requests</h2><p>Pharmacy status updates change this browser's simulated patient tracker.</p></div><label>FILTER<select value={reservationFilter} onChange={(event) => setReservationFilter(event.target.value)}><option value="all">All statuses</option>{allReservationStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label></div>
              {inventoryMessage && <p className="inline-message" role="status">{inventoryMessage}</p>}
              {filteredReservations.length === 0 ? <div className="empty-state"><h3>No reservations here</h3><p>There are no requests matching this pharmacy and status filter.</p><button className="outline-button" onClick={() => setReservationFilter("all")}>Show all requests</button></div> : <div className="reservation-list">{filteredReservations.map((reservation) => <ReservationCard key={reservation.id} reservation={reservation} now={now} onCancel={cancelReservation} pharmacyMode onStatusChange={(status) => updateReservationStatus(reservation, status)} options={statusOptions(reservation.status)} />)}</div>}
            </section>
          )}

          {workspaceTab === "analytics" && (
            <section className="dashboard-content">
              <div className="metric-grid">
                <MetricCard label="Tracked searches" value={data.searches.length} detail="Search actions in this browser" icon="⌕" />
                <MetricCard label="Unavailable searches" value={data.searches.filter((event) => event.medicineId !== null && !event.available).length} detail="No sample stock at search time" icon="!" tone={data.searches.some((event) => event.medicineId !== null && !event.available) ? "warning" : ""} />
                <MetricCard label="Reservations" value={data.reservations.filter((reservation) => reservation.pharmacyId === activePharmacyId).length} detail="All statuses for this pharmacy" icon="⌑" />
                <MetricCard label="Inventory lines" value={allPharmacyInventory.length} detail="Current selected pharmacy" icon="▤" />
              </div>
              <div className="analytics-grid">
                <section className="dashboard-panel chart-panel">
                  <div className="panel-heading"><div><span className="eyebrow">LAST 7 DAYS · ACTUAL DEMO CHANGES</span><h2>Stock movement & reservations</h2></div></div>
                  {pharmacyStockEventCount + pharmacyReservationHistory.length === 0 ? <div className="small-empty chart-empty">No tracked stock changes or reservation requests yet. Update inventory or create a demo request to build this chart.</div> : <div className="trend-chart" role="img" aria-label="Seven-day inventory movement and reservation trend">{trendDays.map((day) => { const scale = Math.max(1, ...trendDays.map((item) => Math.max(Math.abs(item.stockMovement), item.reservations))); return <div className="trend-day" key={day.label}><div className="trend-bars"><span className="bar-stock" style={{ height: `${Math.max(3, (Math.abs(day.stockMovement) / scale) * 100)}%` }} title={`${day.stockMovement >= 0 ? "+" : ""}${day.stockMovement} net stock units`} /><span className="bar-reservation" style={{ height: `${Math.max(3, (day.reservations / scale) * 100)}%` }} title={`${day.reservations} reservations`} /></div><small>{day.label}</small></div>; })}<div className="chart-legend"><span><i className="bar-stock" /> Net stock units</span><span><i className="bar-reservation" /> Reservations</span></div></div>}
                </section>
                <section className="dashboard-panel"><div className="panel-heading"><div><span className="eyebrow">DEMAND SIGNALS</span><h2>Most searched</h2></div></div>{mostSearched.length === 0 ? <div className="small-empty">No medicine searches have been recorded yet.</div> : <ol className="ranked-list">{mostSearched.map(({ medicine, count }) => <li key={medicine.id}><span>{medicine.name}</span><strong>{count} search{count === 1 ? "" : "es"}</strong></li>)}</ol>}</section>
                <section className="dashboard-panel"><div className="panel-heading"><div><span className="eyebrow">STOCK OPPORTUNITIES</span><h2>Often unavailable</h2></div></div>{unavailableSearches.length === 0 ? <div className="small-empty">No unavailable searches recorded. This insight updates from searches made in this demo.</div> : <ol className="ranked-list">{unavailableSearches.map(([query, count]) => <li key={query}><span>{query}</span><strong>{count} time{count === 1 ? "" : "s"}</strong></li>)}</ol>}</section>
                <section className="dashboard-panel"><div className="panel-heading"><div><span className="eyebrow">RESTOCK INSIGHT</span><h2>Low stock now</h2></div><button className="text-button" onClick={() => setWorkspaceTab("inventory")}>Open inventory ↗</button></div>{lowStockEntries.length === 0 ? <div className="small-empty">No current inventory items meet the low-stock threshold.</div> : <ol className="ranked-list">{lowStockEntries.map((entry) => <li key={entry.id}><span>{medicines.find((medicine) => medicine.id === entry.medicineId)?.name}</span><strong>{availableQuantity(activePharmacyId, entry.medicineId, data, now)} available</strong></li>)}</ol>}</section>
              </div>
              <p className="demo-disclaimer">Analytics are derived from actions performed in this browser and the current sample inventory only. No external search demand, live sales or network-wide statistics are included.</p>
            </section>
          )}
        </main>
      )}

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">✚</span><span>mednear<span className="brand-period">.</span></span></a><p>Healthcare discovery, closer to home.</p><span>Concept prototype · Sample data only · Not a medical service</span></footer>

      {selectedMedicine && (
        <div className="modal-backdrop" onClick={() => setSelectedMedicine(null)}>
          <section className="medicine-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="medicine-dialog-title">
            <button className="modal-close" onClick={() => setSelectedMedicine(null)} aria-label="Close medicine details">×</button>
            <span className="eyebrow">{selectedMedicine.category} · UNVERIFIED DEMO INFORMATION</span>
            <h2 id="medicine-dialog-title">{selectedMedicine.name}</h2>
            <p className="modal-generic">{selectedMedicine.generic} · {selectedMedicine.form} · {selectedMedicine.strength}</p>
            <div className="medical-unverified">Catalogue information is unverified sample content, not medical advice. Do not use it to change or substitute a prescribed medicine.</div>
            <div className="detail-section"><span>01</span><div><h3>Overview & active ingredient</h3><p>{selectedMedicine.description} Active ingredient: {selectedMedicine.activeIngredient}.</p></div></div>
            <div className="detail-section"><span>02</span><div><h3>Common uses · unverified</h3><p>{selectedMedicine.uses}</p></div></div>
            <div className="detail-section"><span>03</span><div><h3>Precautions · unverified</h3><p>{selectedMedicine.precautions}</p></div></div>
            <div className="detail-section"><span>04</span><div><h3>Side effects · unverified</h3><p>{selectedMedicine.sideEffects}</p></div></div>
            <div className="detail-section"><span>05</span><div><h3>Interactions · unverified</h3><p>{selectedMedicine.interactions}</p></div></div>
            <div className="detail-section"><span>06</span><div><h3>Storage · unverified</h3><p>{selectedMedicine.storage}</p></div></div>
            <div className="detail-section"><span>07</span><div><h3>Prescription information</h3><p>{selectedMedicine.prescription}</p></div></div>
            <div className="detail-section"><span>08</span><div><h3>Manufacturer listing</h3><p>{selectedMedicine.manufacturer}</p></div></div>
            <button className="primary-button full-button" onClick={() => { setAvailabilityMedicineId(selectedMedicine.id); setSelectedMedicine(null); document.getElementById("pharmacies")?.scrollIntoView({ behavior: "smooth" }); }}>Check sample pharmacy availability <span>↗</span></button>
          </section>
        </div>
      )}

      {pharmacyDetails && (
        <div className="modal-backdrop" onClick={() => setPharmacyDetails(null)}>
          <section className="reservation-modal pharmacy-detail-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="pharmacy-dialog-title">
            <button className="modal-close" onClick={() => setPharmacyDetails(null)} aria-label="Close pharmacy details">×</button>
            <span className="eyebrow">SAMPLE PHARMACY LISTING · NOT VERIFIED</span>
            <h2 id="pharmacy-dialog-title">{pharmacyDetails.name}</h2>
            <p className="modal-generic">{pharmacyDetails.address} · PIN {pharmacyDetails.pincode}</p>
            <div className="detail-section"><span>01</span><div><h3>Demo locality & distance</h3><p>{pharmacyDetails.locality}, {pharmacyDetails.city} · Illustrative distance {pharmacyDetails.distance.toFixed(1)} km.</p></div></div>
            <div className="detail-section"><span>02</span><div><h3>Sample opening hours</h3><p>{pharmacyDetails.hours}. This sample schedule is not live or verified.</p></div></div>
            <div className="detail-section"><span>03</span><div><h3>Sample contact</h3><p>{pharmacyDetails.phone}. Contact details are illustrative.</p></div></div>
            <div className="modal-warning">No real-time pharmacy profile, stock feed, opening status, location or confirmation is connected.</div>
            <div className="pharmacy-detail-actions"><a className="small-dark-button" href={`tel:${pharmacyDetails.phone.replaceAll(" ", "")}`}>Call sample number</a><a className="small-dark-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pharmacyDetails.address)}`} target="_blank" rel="noreferrer">Open directions</a></div>
          </section>
        </div>
      )}

      {reservationOpen && selectedPharmacy && (
        <div className="modal-backdrop" onClick={closeReservation}>
          <section className="reservation-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="reservation-dialog-title">
            <button className="modal-close" onClick={closeReservation} aria-label="Close reservation request">×</button>
            {!reservationSuccess ? (
              <>
                <span className="eyebrow">SIMULATED REQUEST · NOT A CONFIRMED ORDER</span><h2 id="reservation-dialog-title">Request a 30-minute hold.</h2>
                <p className="modal-generic">This creates a local demo request only. It will not contact the pharmacy. Your contact details are not saved.</p>
                <div className="reservation-summary"><div><small>MEDICINE</small><strong>{selectedAvailabilityMedicine.name}</strong></div><div><small>PHARMACY</small><strong>{selectedPharmacy.name}</strong></div><div><small>RECENTLY CONFIRMED DEMO STOCK</small><strong>{selectedPharmacyAvailability?.confidence === "confirmed" ? `${selectedPharmacyAvailability.available} units` : selectedPharmacyAvailability?.confidence === "stale" ? "Stale · call to verify" : "Unknown"}</strong></div><div><small>LOWEST BATCH PRICE · DEMO</small><strong>₹{selectedPharmacyAvailability?.confidence === "confirmed" ? lowestPricedBatch(selectedPharmacy.id, selectedAvailabilityMedicine.id, data, now)?.price ?? "—" : "—"}</strong></div></div>
                {selectedPharmacyAvailability?.confidence !== "confirmed" && <div className="modal-warning">{selectedPharmacyAvailability?.confidence === "stale" ? "The latest inventory update is over four hours old. This demo blocks holds on stale listings; call the pharmacy to verify." : "There is no current, unexpired inventory listing for this medicine, so availability is unknown."}</div>}
                <form onSubmit={submitReservation} className="reservation-form">
                  <label>Your name<input required minLength={2} maxLength={70} value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Enter your name" /></label>
                  <label>Mobile number<input required type="tel" pattern="[0-9+]{8,16}" value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} placeholder="Digits, optional + prefix" /></label>
                  <label>Quantity<input required type="number" min="1" max={selectedPharmacyAvailability?.available ?? 0} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} /></label>
                  <button type="submit" className="primary-button full-button" disabled={selectedPharmacyAvailability?.confidence !== "confirmed" || (selectedPharmacyAvailability?.available ?? 0) === 0}>Create simulated request <span>↗</span></button>
                </form>
                {reservationMessage && <div className="inline-error" role="alert">{reservationMessage}</div>}
                <p className="modal-warning">No real reservation is made. The pharmacy has not confirmed stock or received this request.</p>
              </>
            ) : (
              <div className="reservation-confirmation"><span className="eyebrow">LOCAL DEMO REQUEST CREATED</span><h2 id="reservation-dialog-title">Request saved.</h2><p>Reference <strong>{reservationSuccess.id}</strong></p><p>{selectedAvailabilityMedicine.name} · {reservationSuccess.quantity} unit(s) · {selectedPharmacy.name}</p><StatusBadge status={reservationSuccess.status} /><p className="countdown-note">Demo hold expires in <strong>{formatCountdown(reservationSuccess.expiresAt, now)}</strong>. This is not a real pharmacy-confirmed reservation.</p><button className="primary-button full-button" onClick={closeReservation}>Done</button></div>
            )}
          </section>
        </div>
      )}

      {inventoryFormOpen && (
        <div className="modal-backdrop" onClick={() => setInventoryFormOpen(false)}>
          <section className="reservation-modal inventory-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="inventory-dialog-title">
            <button className="modal-close" onClick={() => setInventoryFormOpen(false)} aria-label="Close inventory form">×</button>
            <span className="eyebrow">DEMO INVENTORY · {activePharmacy.name}</span><h2 id="inventory-dialog-title">{editingInventory ? "Edit stock entry." : "Add stock entry."}</h2>
            <form onSubmit={saveInventory} className="reservation-form">
              <label>Medicine<select value={inventoryMedicineId} onChange={(event) => setInventoryMedicineId(Number(event.target.value))} disabled={Boolean(editingInventory)}>{medicines.map((medicine) => <option key={medicine.id} value={medicine.id}>{medicine.name} · {medicine.strength}</option>)}</select></label>
              <label>Quantity in stock<input type="number" required min="0" step="1" value={inventoryQuantity} onChange={(event) => setInventoryQuantity(event.target.value)} /></label>
              <label>Unit price (₹)<input type="number" required min="0" step="0.01" value={inventoryPrice} onChange={(event) => setInventoryPrice(event.target.value)} /></label>
              <label>Batch number<input required maxLength={40} value={inventoryBatch} onChange={(event) => setInventoryBatch(event.target.value)} placeholder="e.g. DEMO-24-A" /></label>
              <label>Expiry date<input type="date" required min={new Date().toISOString().slice(0, 10)} value={inventoryExpiry} onChange={(event) => setInventoryExpiry(event.target.value)} /></label>
              {inventoryMessage && <div className="inline-error" role="alert">{inventoryMessage}</div>}
              <button type="submit" className="primary-button full-button">{editingInventory ? "Save changes" : "Add to inventory"} <span>↗</span></button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function PharmacyResults({
  rows,
  medicine,
  now,
  onReserve,
  onDetails,
}: {
  rows: Array<{
    pharmacy: Pharmacy;
    availability: PharmacyAvailability;
    item: InventoryEntry | undefined;
  }>;
  medicine: Medicine;
  now: number;
  onReserve: (pharmacy: Pharmacy) => void;
  onDetails: (pharmacy: Pharmacy) => void;
}) {
  if (rows.length === 0) return null;
  return (
    <div className="pharmacy-list">
      {rows.map(({ pharmacy, availability, item }) => (
        <article className="pharmacy-card" key={pharmacy.id}>
          <div className="pharmacy-card-main">
            <div className="pharmacy-icon">✚</div>
            <div className="pharmacy-info">
              <div className="pharmacy-name-line"><h3>{pharmacy.name}</h3><span className="demo-badge">Sample listing</span></div>
              <p className="pharmacy-locality">{pharmacy.locality}, {pharmacy.city} <span>·</span> {pharmacy.distance.toFixed(1)} km · PIN {pharmacy.pincode}</p>
              <p className="pharmacy-address">{pharmacy.address}</p>
              <div className="pharmacy-meta-line"><span>★ {pharmacy.rating} · sample</span><span>Demo hours: {pharmacy.hours}</span><span className={pharmacy.demoOpen ? "demo-open" : "demo-closed"}>{pharmacy.demoOpen ? "Open in sample schedule" : "Closed in sample schedule"}</span></div>
            </div>
            <div className={`stock-indicator confidence-${availability.confidence}`}>
              <span className={`confidence-badge confidence-${availability.confidence}`}>
                {availability.confidence === "confirmed" ? "Confirmed · demo" : availability.confidence === "stale" ? "Stale listing" : "Unknown"}
              </span>
              <strong>{availability.confidence === "confirmed" && availability.available > 0 ? availability.available : "—"} <small>{availability.confidence === "confirmed" && availability.available > 0 ? "available" : ""}</small></strong>
              <span className={availability.confidence === "confirmed" && availability.available > 0 ? "in-stock" : "out-stock"}>
                {availability.confidence === "confirmed"
                  ? availability.available > 0 ? "Recent demo update" : "Recently updated · none available"
                  : availability.confidence === "stale"
                    ? `${availability.reported} listed · verify by phone`
                    : "No current stock listing"}
              </span>
              {availability.confidence === "confirmed" && item && <span className="pharmacy-price">₹{item.price} · demo price</span>}
            </div>
          </div>
          <div className="pharmacy-card-footer"><span>{availability.updatedAt ? `Last inventory update ${formatAge(availability.updatedAt, now)}` : "No stock update"} · {medicine.name}</span><div><button className="pharmacy-detail-button" onClick={() => onDetails(pharmacy)}>Details</button><a className="text-link" href={`tel:${pharmacy.phone.replaceAll(" ", "")}`}>Call ↗</a><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pharmacy.address)}`} target="_blank" rel="noreferrer">Directions ↗</a><button className="small-dark-button" onClick={() => onReserve(pharmacy)} disabled={availability.confidence !== "confirmed" || availability.available === 0}>Request demo hold</button></div></div>
        </article>
      ))}
    </div>
  );
}

function formatCountdown(expiresAt: string, now: number) {
  const seconds = Math.max(0, Math.floor((new Date(expiresAt).getTime() - now) / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function StatusBadge({ status }: { status: ReservationStatus }) {
  return <span className={`status-badge status-${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span>;
}

function ReservationCard({
  reservation,
  now,
  onCancel,
  pharmacyMode = false,
  onStatusChange,
  options = [],
}: {
  reservation: Reservation;
  now: number;
  onCancel: (id: string) => void;
  pharmacyMode?: boolean;
  onStatusChange?: (status: ReservationStatus) => void;
  options?: ReservationStatus[];
}) {
  const medicine = medicines.find((item) => item.id === reservation.medicineId);
  const pharmacy = pharmacies.find((item) => item.id === reservation.pharmacyId);
  return (
    <article className="reservation-card">
      <div className="reservation-card-main"><div><span className="reservation-reference">{reservation.id}</span><h3>{medicine?.name ?? "Medicine"} <span>· {reservation.quantity} unit(s)</span></h3><p>{pharmacy?.name ?? "Pharmacy"} · Requested {formatUpdated(reservation.createdAt)}</p></div><StatusBadge status={reservation.status} /></div>
      <div className="reservation-card-footer">
        {activeReservationStatuses.includes(reservation.status) ? <span className="countdown-note">Demo hold remaining: <strong>{formatCountdown(reservation.expiresAt, now)}</strong></span> : <span className="countdown-note">Hold is no longer active.</span>}
        <div>{pharmacyMode && onStatusChange && <label className="status-control">Update status<select value={reservation.status} onChange={(event) => onStatusChange(event.target.value as ReservationStatus)}>{options.map((status) => <option key={status} value={status}>{status}</option>)}</select></label>}{!pharmacyMode && activeReservationStatuses.includes(reservation.status) && <button className="cancel-button" onClick={() => onCancel(reservation.id)}>Cancel request</button>}</div>
      </div>
      <p className="reservation-simulation-note">{pharmacyMode ? "Status changes are simulated locally; the patient sees them only in this browser." : "Simulated request only. No pharmacy has received or confirmed this request."}</p>
    </article>
  );
}

function MetricCard({ label, value, detail, icon, tone = "" }: { label: string; value: number; detail: string; icon: string; tone?: string }) {
  return <article className={`metric-card ${tone}`}><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

function InventoryAlert({ entry, data, pharmacyId, now }: { entry: InventoryEntry; data: DemoData; pharmacyId: number; now: number }) {
  const medicine = medicines.find((item) => item.id === entry.medicineId);
  const available = availableQuantity(pharmacyId, entry.medicineId, data, now);
  const daysLeft = Math.ceil((new Date(`${entry.expiryDate}T23:59:59`).getTime() - now) / 86_400_000);
  const expired = daysLeft < 0;
  const detail = expired
    ? `Expired ${Math.abs(daysLeft)} day(s) ago · batch ${entry.batchNumber}`
    : `Expiry in ${daysLeft} days · batch ${entry.batchNumber}`;
  return <div className="alert-row"><span className="alert-dot" /><div><strong>{medicine?.name ?? "Medicine"}</strong><small>{expired ? detail : available <= 5 ? `Low stock · ${available} available` : detail}</small></div><span className="alert-kind">{expired ? "Expired" : available <= 5 ? "Restock" : "Expiry"}</span></div>;
}

function CompactReservation({ reservation, now }: { reservation: Reservation; now: number }) {
  const medicine = medicines.find((item) => item.id === reservation.medicineId);
  return <div className="compact-reservation"><div><strong>{medicine?.name ?? "Medicine"}</strong><small>{reservation.id} · {formatCountdown(reservation.expiresAt, now)} left</small></div><StatusBadge status={reservation.status} /></div>;
}

export default App;
