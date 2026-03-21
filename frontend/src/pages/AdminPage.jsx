// Nessart simple comments: clean file header
import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function AdminPanel() {
  const [items, setItems] = useState([]);
  const [activeType, setActiveType] = useState("movie");
  const [editId, setEditId] = useState(null);

  const WEATHER_OPTIONS = [
    { value: "sunny", label: "☀ Sunny (Clear / Sun)" },
    { value: "cloudy", label: "☁ Cloudy (Fog / Mist / Haze)" },
    { value: "rainy", label: "🌧 Rainy (Rain / Drizzle)" },
    { value: "cold", label: "❄ Cold (Snow / Freezing)" },
    { value: "stormy", label: "⛈ Stormy (Thunder / Storm)" },
    { value: "hot", label: "🔥 Hot (Heat / Warm)" },
  ];

  const MEAL_OPTIONS = ["morning", "afternoon", "evening", "night"];

  const COUNTRY_CODES = [
    "IN","US","CA","GB","JP","KR","AU","FR","DE",
    "IT","ES","RU","BR","MX","ZA","SG","AE","SA",
    "CH","NL","SE","NO","DK","FI","NZ","TR","ID",
    "PH","TH","CN"
  ];

  const COUNTRY_NAMES = {
    IN: "India",
    US: "United States",
    CA: "Canada",
    GB: "United Kingdom",
    JP: "Japan",
    KR: "South Korea",
    AU: "Australia",
    FR: "France",
    DE: "Germany",
    IT: "Italy",
    ES: "Spain",
    RU: "Russia",
    BR: "Brazil",
    MX: "Mexico",
    ZA: "South Africa",
    SG: "Singapore",
    AE: "United Arab Emirates",
    SA: "Saudi Arabia",
    CH: "Switzerland",
    NL: "Netherlands",
    SE: "Sweden",
    NO: "Norway",
    DK: "Denmark",
    FI: "Finland",
    NZ: "New Zealand",
    TR: "Turkey",
    ID: "Indonesia",
    PH: "Philippines",
    TH: "Thailand",
    CN: "China",
  };

  const [filters, setFilters] = useState({
    weather: "",
    mealTime: "",
    country: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const updateFilter = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const [form, setForm] = useState({
    type: "movie",
    title: "",
    weatherTags: "",
    image: "",
    link: "",
    description: "",
    mealTime: "morning",
    rating: "",
    ratingCount: "",
    country: "",
  });

  const [loading, setLoading] = useState(false);

  const loadItems = async () => {
    try {
      const res = await API.get("/api/admin/all");
      if (res.data.success) setItems(res.data.items);
    } catch (err) {
      console.error("LOAD ITEMS ERROR:", err);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitItem = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let res;
      if (editId) {
        res = await API.put(`/api/admin/update/${editId}`, form);
      } else {
        res = await API.post("/api/admin/add", form);
      }

      if (res.data.success) {
        alert(editId ? "Item Updated Successfully!" : "Item Added!");
        resetForm();
        loadItems();
      }
    } catch (err) {
      alert("Failed to save item.");
      console.error(err);
    }

    setLoading(false);
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      type: activeType,
      title: "",
      weatherTags: "",
      image: "",
      link: "",
      description: "",
      mealTime: "morning",
      rating: "",
      ratingCount: "",
      country: "",
    });
  };

  const deleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    try {
      const res = await API.delete(`/api/admin/delete/${id}`);
      if (res.data.success) {
        alert("Item deleted");
        loadItems();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);

    let link = "";
    if (item.type === "movie") link = item.metadata?.trailer || "";
    if (item.type === "song") link = item.metadata?.spotify || "";
    if (item.type === "food") link = item.orderLink || "";

    setForm({
      type: item.type,
      title: item.title,
      weatherTags: (item.conditionTags || []).join(","),
      image: item.image,
      link,
      description: item.description,
      mealTime: item.mealTime || "morning",
      rating: item.rating,
      ratingCount: item.ratingCount,
      country: item.country || "",
    });

    setActiveType(item.type);
  };

  const addWeatherTag = (tag) => {
    const tags = form.weatherTags.split(",").filter((t) => t.trim() !== "");

    if (!tags.includes(tag)) tags.push(tag);

    setForm({ ...form, weatherTags: tags.join(",") });
  };

  const removeTag = (tag) => {
    const newTags = form.weatherTags
      .split(",")
      .filter((t) => t.trim() !== tag)
      .join(",");
    setForm({ ...form, weatherTags: newTags });
  };

  const filteredItems = items
    .filter((i) => i.type === activeType)
    .filter((i) => {
      if (filters.weather && !i.conditionTags.includes(filters.weather))
        return false;
      if (activeType === "food") {
        if (filters.mealTime && i.mealTime !== filters.mealTime) return false;
        if (filters.country && i.country !== filters.country) return false;
      }
      if (searchQuery.trim() !== "") {
        return i.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
      }
      return true;
    });

  return (
    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold text-center mb-6">Admin Panel</h1>

      {/* TYPE BUTTONS */}
      <div className="flex justify-center gap-4 mb-6">
        {["movie", "song", "food"].map((t) => (
          <button
            key={t}
            onClick={() => {
              setActiveType(t);
              setForm({ ...form, type: t });
            }}
            className={`px-6 py-2 rounded-lg font-semibold ${
              activeType === t ? "bg-blue-600" : "bg-gray-600"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* FILTERS */}
      <div className="bg-white/10 p-4 rounded-lg mb-8 max-w-4xl mx-auto">
        <h2 className="font-bold text-xl mb-3">Filters</h2>

        {/* Text Search */}
        <div className="mb-4">
          <label>Search by Title</label>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search titles..."
            className="w-full p-2 rounded bg-gray-200 text-black"
          />
        </div>

        {/* Weather Filter */}
        <div>
          <label>Weather</label>
          <select
            name="weather"
            value={filters.weather}
            onChange={updateFilter}
            className="w-full p-2 rounded bg-gray-300 text-black font-semibold"
          >
            <option value="">All</option>
            {WEATHER_OPTIONS.map((w) => (
              <option key={w.value} value={w.value}>{w.label}</option>
            ))}
          </select>
        </div>

        {/* Food Only Filters */}
        {activeType === "food" && (
          <div className="grid grid-cols-2 gap-4 mt-4">

            {/* COUNTRY FILTER */}
            <div>
              <label>Country</label>
              <select
                name="country"
                value={filters.country}
                onChange={updateFilter}
                className="w-full p-2 rounded bg-gray-300 text-black font-semibold"
              >
                <option value="">All</option>
                {COUNTRY_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code} ({COUNTRY_NAMES[code]})
                  </option>
                ))}
              </select>
            </div>

            {/* MEAL TIME FILTER */}
            <div>
              <label>Meal Time</label>
              <select
                name="mealTime"
                value={filters.mealTime}
                onChange={updateFilter}
                className="w-full p-2 rounded bg-gray-300 text-black font-semibold"
              >
                <option value="">All</option>
                {MEAL_OPTIONS.map((m) => (
                  <option key={m} value={m}>{m.toUpperCase()}</option>
                ))}
              </select>
            </div>

          </div>
        )}
      </div>

      {/* ============================ */}
      {/*           FORM               */}
      {/* ============================ */}
      <form
        onSubmit={submitItem}
        className="bg-white/10 p-6 rounded-lg shadow-lg space-y-4 max-w-3xl mx-auto"
      >
        <h2 className="text-xl font-bold">
          {editId ? "Edit Item" : "Add New Item"}
        </h2>

        {/* Title */}
        <div>
          <label>Title</label>
          <input
            name="title"
            className="w-full p-2 rounded bg-white/20"
            value={form.title}
            onChange={updateForm}
          />
        </div>

        {/* WEATHER TAGS */}
        <div>
          <label>Weather Tags</label>
          <select
            onChange={(e) => addWeatherTag(e.target.value)}
            className="w-full p-2 rounded bg-gray-300 text-black font-semibold"
          >
            <option value="">Select Weather</option>
            {WEATHER_OPTIONS.map((opt) => (
              <option value={opt.value} key={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Chips */}
          <div className="flex gap-2 flex-wrap mt-2">
            {form.weatherTags
              .split(",")
              .filter((t) => t.trim() !== "")
              .map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-blue-600 text-white flex items-center gap-2"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="font-bold text-red-300"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        </div>

        {/* IMAGE */}
        <div>
          <label>Image</label>
          <input
            name="image"
            value={form.image}
            onChange={updateForm}
            className="w-full p-2 rounded bg-white/20"
          />
        </div>

        {/* RATING */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Rating</label>
            <input
              name="rating"
              value={form.rating}
              onChange={updateForm}
              type="number"
              className="w-full p-2 rounded bg-white/20"
            />
          </div>
          <div>
            <label>Rating Count</label>
            <input
              name="ratingCount"
              value={form.ratingCount}
              onChange={updateForm}
              type="number"
              className="w-full p-2 rounded bg-white/20"
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={updateForm}
            className="w-full p-2 rounded bg-white/20"
          />
        </div>

        {/* LINK */}
        <div>
          <label>
            {activeType === "movie"
              ? "Trailer Link"
              : activeType === "song"
              ? "Spotify Link"
              : "Order Link"}
          </label>
          <input
            name="link"
            value={form.link}
            onChange={updateForm}
            className="w-full p-2 rounded bg-white/20"
          />
        </div>

        {/* FOOD ONLY */}
        {activeType === "food" && (
          <>
            {/* COUNTRY */}
            <div>
              <label>Country</label>
              <select
                name="country"
                value={form.country}
                onChange={updateForm}
                className="w-full p-2 rounded bg-gray-300 text-black"
              >
                <option value="">Select Country</option>
                {COUNTRY_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code} ({COUNTRY_NAMES[code]})
                  </option>
                ))}
              </select>
            </div>

            {/* MEAL TIME */}
            <div>
              <label>Meal Time</label>
              <select
                name="mealTime"
                value={form.mealTime}
                onChange={updateForm}
                className="w-full p-2 rounded bg-gray-300 text-black"
              >
                {MEAL_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-500 py-2 rounded font-bold text-black"
        >
          {loading ? "Saving..." : editId ? "Update Item" : "Add Item"}
        </button>
      </form>

      {/* ITEM GRID */}
      <h2 className="text-2xl font-bold text-center my-6">
        {activeType.toUpperCase()} LIST
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item._id} className="bg-white/10 p-4 rounded shadow-lg">
            <img
              src={item.image}
              className="w-full h-40 object-cover rounded"
              alt={item.title}
            />

            <h3 className="text-lg font-bold mt-3">{item.title}</h3>
            <p className="text-gray-300 capitalize">{item.type}</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => startEdit(item)}
                className="bg-yellow-500 px-3 py-1 rounded text-black font-bold"
              >
                Edit
              </button>
              <button
                onClick={() => deleteItem(item._id)}
                className="bg-red-500 px-3 py-1 rounded text-white font-bold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
