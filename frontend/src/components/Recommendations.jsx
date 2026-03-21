// Nessart simple comments: clean file header
import React, { useState, useEffect, useCallback } from "react";
import API from "../utils/api";
import "./CinemaCard.css";

const FALLBACK_IMAGES = {
  movie:
    "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=60",
  song:
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=60",
  food:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60",
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function toSpotifyEmbed(url) {
  if (!url) return null;

  let id = null;

  if (url.includes("open.spotify.com")) {
    id = url.split("/track/")[1]?.split("?")[0];
  } else if (url.startsWith("spotify:track:")) {
    id = url.replace("spotify:track:", "");
  }

  if (!id) return null;

  return `https://open.spotify.com/embed/track/${id}`;
}

const countryTimezones = {
  AF: "Asia/Kabul",
  AL: "Europe/Tirane",
  DZ: "Africa/Algiers",
  AD: "Europe/Andorra",
  AO: "Africa/Luanda",
  AR: "America/Argentina/Buenos_Aires",
  AM: "Asia/Yerevan",
  AU: "Australia/Sydney",
  AT: "Europe/Vienna",
  AZ: "Asia/Baku",
  BS: "America/Nassau",
  BH: "Asia/Bahrain",
  BD: "Asia/Dhaka",
  BB: "America/Barbados",
  BY: "Europe/Minsk",
  BE: "Europe/Brussels",
  BZ: "America/Belize",
  BJ: "Africa/Porto-Novo",
  BT: "Asia/Thimphu",
  BO: "America/La_Paz",
  BA: "Europe/Sarajevo",
  BW: "Africa/Gaborone",
  BR: "America/Sao_Paulo",
  BN: "Asia/Brunei",
  BG: "Europe/Sofia",
  BF: "Africa/Ouagadougou",
  BI: "Africa/Bujumbura",
  KH: "Asia/Phnom_Penh",
  CM: "Africa/Douala",
  CA: "America/Toronto",
  CV: "Atlantic/Cape_Verde",
  CF: "Africa/Bangui",
  TD: "Africa/Ndjamena",
  CL: "America/Santiago",
  CN: "Asia/Shanghai",
  CO: "America/Bogota",
  KM: "Indian/Comoro",
  CG: "Africa/Brazzaville",
  CR: "America/Costa_Rica",
  HR: "Europe/Zagreb",
  CU: "America/Havana",
  CY: "Asia/Nicosia",
  CZ: "Europe/Prague",
  DK: "Europe/Copenhagen",
  DJ: "Africa/Djibouti",
  DM: "America/Dominica",
  DO: "America/Santo_Domingo",
  EC: "America/Guayaquil",
  EG: "Africa/Cairo",
  SV: "America/El_Salvador",
  GQ: "Africa/Malabo",
  ER: "Africa/Asmara",
  EE: "Europe/Tallinn",
  SZ: "Africa/Mbabane",
  ET: "Africa/Addis_Ababa",
  FJ: "Pacific/Fiji",
  FI: "Europe/Helsinki",
  FR: "Europe/Paris",
  GA: "Africa/Libreville",
  GM: "Africa/Banjul",
  GE: "Asia/Tbilisi",
  DE: "Europe/Berlin",
  GH: "Africa/Accra",
  GR: "Europe/Athens",
  GD: "America/Grenada",
  GT: "America/Guatemala",
  GN: "Africa/Conakry",
  GW: "Africa/Bissau",
  HT: "America/Port-au-Prince",
  HN: "America/Tegucigalpa",
  HU: "Europe/Budapest",
  IS: "Atlantic/Reykjavik",
  IN: "Asia/Kolkata",
  ID: "Asia/Jakarta",
  IR: "Asia/Tehran",
  IQ: "Asia/Baghdad",
  IE: "Europe/Dublin",
  IL: "Asia/Jerusalem",
  IT: "Europe/Rome",
  JM: "America/Jamaica",
  JP: "Asia/Tokyo",
  JO: "Asia/Amman",
  KZ: "Asia/Almaty",
  KE: "Africa/Nairobi",
  KI: "Pacific/Tarawa",
  KP: "Asia/Pyongyang",
  KR: "Asia/Seoul",
  KW: "Asia/Kuwait",
  KG: "Asia/Bishkek",
  LA: "Asia/Vientiane",
  LV: "Europe/Riga",
  LB: "Asia/Beirut",
  LS: "Africa/Maseru",
  LR: "Africa/Monrovia",
  LY: "Africa/Tripoli",
  LI: "Europe/Vaduz",
  LT: "Europe/Vilnius",
  LU: "Europe/Luxembourg",
  MG: "Indian/Antananarivo",
  MW: "Africa/Blantyre",
  MY: "Asia/Kuala_Lumpur",
  MV: "Asia/Male",
  ML: "Africa/Bamako",
  MT: "Europe/Malta",
  MH: "Pacific/Majuro",
  MR: "Africa/Nouakchott",
  MU: "Indian/Mauritius",
  MX: "America/Mexico_City",
  FM: "Pacific/Pohnpei",
  MD: "Europe/Chisinau",
  MC: "Europe/Monaco",
  MN: "Asia/Ulaanbaatar",
  ME: "Europe/Podgorica",
  MA: "Africa/Casablanca",
  MZ: "Africa/Maputo",
  MM: "Asia/Yangon",
  NA: "Africa/Windhoek",
  NR: "Pacific/Nauru",
  NP: "Asia/Kathmandu",
  NL: "Europe/Amsterdam",
  NZ: "Pacific/Auckland",
  NI: "America/Managua",
  NE: "Africa/Niamey",
  NG: "Africa/Lagos",
  MK: "Europe/Skopje",
  NO: "Europe/Oslo",
  OM: "Asia/Muscat",
  PK: "Asia/Karachi",
  PW: "Pacific/Palau",
  PA: "America/Panama",
  PG: "Pacific/Port_Moresby",
  PY: "America/Asuncion",
  PE: "America/Lima",
  PH: "Asia/Manila",
  PL: "Europe/Warsaw",
  PT: "Europe/Lisbon",
  QA: "Asia/Qatar",
  RO: "Europe/Bucharest",
  RU: "Europe/Moscow",
  RW: "Africa/Kigali",
  KN: "America/St_Kitts",
  LC: "America/St_Lucia",
  VC: "America/St_Vincent",
  WS: "Pacific/Apia",
  SM: "Europe/San_Marino",
  ST: "Africa/Sao_Tome",
  SA: "Asia/Riyadh",
  SN: "Africa/Dakar",
  RS: "Europe/Belgrade",
  SC: "Indian/Mahe",
  SL: "Africa/Freetown",
  SG: "Asia/Singapore",
  SK: "Europe/Bratislava",
  SI: "Europe/Ljubljana",
  SB: "Pacific/Guadalcanal",
  SO: "Africa/Mogadishu",
  ZA: "Africa/Johannesburg",
  ES: "Europe/Madrid",
  LK: "Asia/Colombo",
  SD: "Africa/Khartoum",
  SR: "America/Paramaribo",
  SE: "Europe/Stockholm",
  CH: "Europe/Zurich",
  SY: "Asia/Damascus",
  TW: "Asia/Taipei",
  TJ: "Asia/Dushanbe",
  TZ: "Africa/Dar_es_Salaam",
  TH: "Asia/Bangkok",
  TG: "Africa/Lome",
  TO: "Pacific/Tongatapu",
  TT: "America/Port_of_Spain",
  TN: "Africa/Tunis",
  TR: "Europe/Istanbul",
  TM: "Asia/Ashgabat",
  TV: "Pacific/Funafuti",
  UG: "Africa/Kampala",
  UA: "Europe/Kyiv",
  AE: "Asia/Dubai",
  GB: "Europe/London",
  US: "America/New_York",
  UY: "America/Montevideo",
  UZ: "Asia/Tashkent",
  VU: "Pacific/Efate",
  VA: "Europe/Vatican",
  VE: "America/Caracas",
  VN: "Asia/Ho_Chi_Minh",
  YE: "Asia/Aden",
  ZM: "Africa/Lusaka",
  ZW: "Africa/Harare",
};

function getGreeting(country, isNight = false) {
  const tz = countryTimezones[country] || "Asia/Kolkata";

  const hour = Number(
    new Date().toLocaleString("en-US", {
      hour: "2-digit",
      hour12: false,
      timeZone: tz,
    })
  );

  if (isNight) return "Good Night 🌌";
  if (hour >= 5 && hour < 12) return "Good Morning ☀️";
  if (hour >= 12 && hour < 17) return "Good Afternoon 🌤️";
  if (hour >= 17 && hour < 20) return "Good Evening 🌙";
  return "Good Night 🌌";
}

const Card = React.memo(function Card({
  type,
  emoji,
  item,
  onNext,
  onPrev,
  safeLink,
  toggleLike,
  likedNow,
}) {
  if (!item) {
    return (
      <div className="netflix-card">
        <div className="netflix-content text-center text-white">
          <p>No {type} Found</p>
        </div>
      </div>
    );
  }

  const img =
    item.image ||
    (type === "Movie"
      ? FALLBACK_IMAGES.movie
      : type === "Song"
      ? FALLBACK_IMAGES.song
      : FALLBACK_IMAGES.food);

  return (
    <div className={`netflix-card ${type === "Song" ? "song-card" : ""}`}>
      {type === "Song" ? (
        item.metadata?.spotify ? (
          <iframe
            src={toSpotifyEmbed(item.metadata.spotify)}
            width="100%"
            height="300"
            frameBorder="0"
            allow="encrypted-media"
            loading="lazy"
            style={{
              borderRadius: "18px",
              display: "block",
              margin: 0,
            }}
          ></iframe>
        ) : item.metadata?.trailer || item.metadata?.link ? (
          <iframe
            width="100%"
            height="300"
            src={
              "https://www.youtube.com/embed/" +
              (item.metadata.trailer || item.metadata.link)
                .split("v=")?.[1]?.split("&")[0]
            }
            title={item.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            style={{
              borderRadius: "18px",
              display: "block",
              margin: 0,
            }}
          ></iframe>
        ) : (
          <img
            src={img}
            alt={item.title}
            className="netflix-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = FALLBACK_IMAGES.song;
            }}
          />
        )
      ) : (
        <img
          src={img}
          alt={item.title}
          className="netflix-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              type === "Movie"
                ? FALLBACK_IMAGES.movie
                : FALLBACK_IMAGES.food;
          }}
        />
      )}

      <div className="netflix-content">
        <div className="flex justify-between items-center">
          <h3 className="netflix-title">
            {emoji} {item.title}
          </h3>

          <button className="text-2xl" onClick={() => toggleLike(item, type)}>
            {likedNow ? "❤️" : "🤍"}
          </button>
        </div>

        <p className="netflix-rating">⭐ {item.rating || 0}</p>

        <p className="netflix-description">
          {item.description || "No description available."}
        </p>

        {type === "Song" ? (
          <div className="flex justify-between mt-4">
            <button
              onClick={onPrev}
              style={{
                padding: "10px 18px",
                background: "#ffffff20",
                borderRadius: "50px",
                color: "white",
                fontWeight: "bold",
                backdropFilter: "blur(6px)",
              }}
            >
              ◀ Previous
            </button>

            <button
              onClick={onNext}
              style={{
                padding: "10px 18px",
                background: "#ffffff20",
                borderRadius: "50px",
                color: "white",
                fontWeight: "bold",
                backdropFilter: "blur(6px)",
              }}
            >
              Next ▶
            </button>
          </div>
        ) : (
          <div className="netflix-buttons">
            <a
              href={safeLink(item)}
              target="_blank"
              rel="noreferrer"
              className="btn-watch"
            >
              {type === "Movie" ? "Watch" : "Order"}
            </a>

            <button className="btn-next" onClick={onNext}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export default function Recommendations({ weather }) {
  const isNight =
    weather?.weather?.[0]?.icon &&
    weather.weather[0].icon.includes("n");

  const [movies, setMovies] = useState([]);
  const [songs, setSongs] = useState([]);
  const [foods, setFoods] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [mIdx, setMIdx] = useState(0);
  const [sIdx, setSIdx] = useState(0);
  const [fIdx, setFIdx] = useState(0);

  const [liked, setLiked] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    API.get(`/api/likes/user-likes/${userId}`).then((res) => {
      if (res.data.success) {
        setLiked(
          (res.data.likes || [])
            .map((l) => l?.itemId?._id)
            .filter(Boolean)
            .map(String)
        );
      }
    });
  }, []);

  useEffect(() => {
    if (!weather) return;

    const cond = weather.weather?.[0]?.main;
    const country = weather.sys?.country;
    const temp = weather.main?.temp;
    const timeTag = new Date().getHours();

    if (!cond || !country) return;

    API.get(
      `/api/recommend?condition=${cond}&country=${country}&temp=${temp}&timeTag=${timeTag}`
    ).then((res) => {
      setMovies(shuffle(res.data.movies || []));
      setSongs(shuffle(res.data.songs || []));
      setFoods(shuffle(res.data.foods || []));

      setMIdx(0);
      setSIdx(0);
      setFIdx(0);
    });
  }, [weather]);

  useEffect(() => {
    setMIdx(0);
    setSIdx(0);
    setFIdx(0);
  }, [searchQuery]);

  const safeLink = useCallback((item) => {
    if (!item) return "";
    const m = item.metadata || {};
    return item.orderLink || m.trailer || m.spotify || m.link || "";
  }, []);

  const filteredMovies = movies.filter((item) =>
    (!searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase().trim()))
  );
  const filteredSongs = songs.filter((item) =>
    (!searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase().trim()))
  );
  const filteredFoods = foods.filter((item) =>
    (!searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase().trim()))
  );

  const toggleLike = useCallback(
    async (item, type) => {
      if (!item?._id) return;

      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Please login to like ❤️");
        return;
      }

      const itemId = String(item._id);
      const isLiked = liked.includes(itemId);

      try {
        if (isLiked) {
          await API.post("/api/likes/unlike", { userId, itemId });
          setLiked((prev) => prev.filter((id) => id !== itemId));
        } else {
          await API.post("/api/likes/like", { userId, itemId, type });
          setLiked((prev) => [...prev, itemId]);
        }
      } catch (e) {
        console.error("Like error:", e);
      }
    },
    [liked]
  );

  const onPrevSong = useCallback(() => {
    if (!filteredSongs.length) return;
    setSIdx((i) => (i === 0 ? filteredSongs.length - 1 : i - 1));
  }, [filteredSongs]);

  const currentMovie = filteredMovies.length
    ? filteredMovies[mIdx % filteredMovies.length]
    : null;
  const currentSong = filteredSongs.length
    ? filteredSongs[sIdx % filteredSongs.length]
    : null;
  const currentFood = filteredFoods.length
    ? filteredFoods[fIdx % filteredFoods.length]
    : null;

  const nextMovie = () => {
    if (!filteredMovies.length) return;
    setMIdx((i) => (i + 1) % filteredMovies.length);
  };

  const nextSong = () => {
    if (!filteredSongs.length) return;
    setSIdx((i) => (i + 1) % filteredSongs.length);
  };

  const nextFood = () => {
    if (!filteredFoods.length) return;
    setFIdx((i) => (i + 1) % filteredFoods.length);
  };

  return (
    <div className="mt-8 max-w-6xl mx-auto">
      {/* 🔥 DYNAMIC GREETING FIXED HERE */}
      <h2 className="text-2xl text-white text-center font-bold mb-3">
        {getGreeting(weather?.sys?.country, isNight)}
      </h2>

      <p className="text-center text-gray-300 mb-6">
        Here are your weather-based picks 🍿🎵🍛
      </p>

      <div className="max-w-md mx-auto mb-6">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title (movie/song/food)"
          className="w-full p-2 rounded bg-white/20 text-white placeholder:text-gray-300"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* MOVIE CARD */}
        <Card
          type="Movie"
          emoji="🎬"
          item={currentMovie}
          safeLink={safeLink}
          toggleLike={toggleLike}
          likedNow={liked.includes(currentMovie?._id)}
          onNext={nextMovie}
        />

        {/* SONG CARD */}
        <Card
          type="Song"
          emoji="🎵"
          item={currentSong}
          safeLink={safeLink}
          toggleLike={toggleLike}
          likedNow={liked.includes(currentSong?._id)}
          onNext={nextSong}
          onPrev={onPrevSong}
        />

        {/* FOOD CARD */}
        <Card
          type="Meal"
          emoji="🍛"
          item={currentFood}
          safeLink={safeLink}
          toggleLike={toggleLike}
          likedNow={liked.includes(currentFood?._id)}
          onNext={nextFood}
        />
      </div>
    </div>
  );
}
