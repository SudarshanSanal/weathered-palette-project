// Nessart simple comments: clean file header
const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

const countryTimezones = {
  AF: "Asia/Kabul",
  AL: "Europe/Tirane",
  DZ: "Africa/Algiers",
  AS: "Pacific/Pago_Pago",
  AD: "Europe/Andorra",
  AO: "Africa/Luanda",
  AR: "America/Argentina/Buenos_Aires",
  AM: "Asia/Yerevan",
  AU: "Australia/Sydney",
  AT: "Europe/Vienna",
  AZ: "Asia/Baku",
  BH: "Asia/Bahrain",
  BD: "Asia/Dhaka",
  BY: "Europe/Minsk",
  BE: "Europe/Brussels",
  BZ: "America/Belize",
  BJ: "Africa/Porto-Novo",
  BT: "Asia/Thimphu",
  BO: "America/La_Paz",
  BA: "Europe/Sarajevo",
  BW: "Africa/Gaborone",
  BR: "America/Sao_Paulo",
  BG: "Europe/Sofia",
  KH: "Asia/Phnom_Penh",
  CM: "Africa/Douala",
  CA: "America/Toronto",
  CL: "America/Santiago",
  CN: "Asia/Shanghai",
  CO: "America/Bogota",
  CR: "America/Costa_Rica",
  HR: "Europe/Zagreb",
  CU: "America/Havana",
  CY: "Asia/Nicosia",
  CZ: "Europe/Prague",
  DK: "Europe/Copenhagen",
  DO: "America/Santo_Domingo",
  EC: "America/Guayaquil",
  EG: "Africa/Cairo",
  SV: "America/El_Salvador",
  EE: "Europe/Tallinn",
  ET: "Africa/Addis_Ababa",
  FI: "Europe/Helsinki",
  FR: "Europe/Paris",
  GE: "Asia/Tbilisi",
  DE: "Europe/Berlin",
  GH: "Africa/Accra",
  GR: "Europe/Athens",
  GT: "America/Guatemala",
  HN: "America/Tegucigalpa",
  HK: "Asia/Hong_Kong",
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
  KR: "Asia/Seoul",
  KW: "Asia/Kuwait",
  KG: "Asia/Bishkek",
  LA: "Asia/Vientiane",
  LV: "Europe/Riga",
  LB: "Asia/Beirut",
  LY: "Africa/Tripoli",
  LT: "Europe/Vilnius",
  LU: "Europe/Luxembourg",
  MO: "Asia/Macau",
  MG: "Indian/Antananarivo",
  MW: "Africa/Blantyre",
  MY: "Asia/Kuala_Lumpur",
  MV: "Indian/Maldives",
  MX: "America/Mexico_City",
  MD: "Europe/Chisinau",
  MN: "Asia/Ulaanbaatar",
  MA: "Africa/Casablanca",
  MZ: "Africa/Maputo",
  NP: "Asia/Kathmandu",
  NL: "Europe/Amsterdam",
  NZ: "Pacific/Auckland",
  NG: "Africa/Lagos",
  MK: "Europe/Skopje",
  NO: "Europe/Oslo",
  OM: "Asia/Muscat",
  PK: "Asia/Karachi",
  PA: "America/Panama",
  PY: "America/Asuncion",
  PE: "America/Lima",
  PH: "Asia/Manila",
  PL: "Europe/Warsaw",
  PT: "Europe/Lisbon",
  PR: "America/Puerto_Rico",
  QA: "Asia/Qatar",
  RO: "Europe/Bucharest",
  RU: "Europe/Moscow",
  RW: "Africa/Kigali",
  SA: "Asia/Riyadh",
  SN: "Africa/Dakar",
  RS: "Europe/Belgrade",
  SG: "Asia/Singapore",
  ZA: "Africa/Johannesburg",
  ES: "Europe/Madrid",
  LK: "Asia/Colombo",
  SE: "Europe/Stockholm",
  CH: "Europe/Zurich",
  TW: "Asia/Taipei",
  TZ: "Africa/Dar_es_Salaam",
  TH: "Asia/Bangkok",
  TR: "Asia/Istanbul",
  UG: "Africa/Kampala",
  UA: "Europe/Kyiv",
  AE: "Asia/Dubai",
  GB: "Europe/London",
  US: "America/New_York",
  UY: "America/Montevideo",
  UZ: "Asia/Tashkent",
  VE: "America/Caracas",
  VN: "Asia/Ho_Chi_Minh",
  YE: "Asia/Aden",
  ZM: "Africa/Lusaka",
  ZW: "Africa/Harare",
};

function getTimeTagForCountry(country) {
  const tz = countryTimezones[country] || "Asia/Kolkata";

  const hour = Number(
    new Date().toLocaleString("en-US", {
      hour: "2-digit",
      hour12: false,
      timeZone: tz,
    })
  );

  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

function mapWeather(condition, temp) {
  condition = condition.toLowerCase();

  if (!isNaN(temp)) {
    if (temp < 0) return "cold";
    if (temp < 15) return "cold";
    if (temp > 35) return "hot";
  }

  if (condition.includes("clear")) return "sunny";
  if (condition.includes("sun")) return "sunny";

  if (condition.includes("cloud")) return "cloudy";
  if (condition.includes("fog")) return "cloudy";
  if (condition.includes("mist")) return "cloudy";
  if (condition.includes("haze")) return "cloudy";
  if (condition.includes("smoke")) return "cloudy";

  if (condition.includes("rain")) return "rainy";
  if (condition.includes("drizzle")) return "rainy";

  if (condition.includes("snow")) return "cold";

  if (condition.includes("thunder")) return "stormy";
  if (condition.includes("storm")) return "stormy";

  return condition;
}

router.get("/", async (req, res) => {
  try {
    let rawCondition = (req.query.condition || "").toLowerCase().trim();
    let country = (req.query.country || "IN").toUpperCase();
    let temperature = Number(req.query.temp || 30);

    const timeTag = getTimeTagForCountry(country);

    let mappedCondition = mapWeather(rawCondition, temperature);

    if (rawCondition.includes("smoke")) {
      mappedCondition = "cloudy";
    }

    console.log("🌤️ Recommend Request:", {
      rawCondition,
      mappedCondition,
      country,
      timeTag,
      temperature,
    });

    const weatherFilter = {
      conditionTags: { $in: [mappedCondition] },
    };

    const [movies, songs] = await Promise.all([
      Item.find({ type: "movie", ...weatherFilter }).sort({ rating: -1 }).lean(),
      Item.find({ type: "song", ...weatherFilter }).sort({ rating: -1 }).lean(),
    ]);

    const countryCode = (country || "").toUpperCase();

    let foods = await Item.find({
      type: "food",
      ...weatherFilter,
      mealTime: timeTag,
      country: countryCode,
    })
      .sort({ rating: -1 })
      .lean();

    if (!foods.length) {
      console.warn(`⚠️ No food found for country ${countryCode}, using fallback food list`);
      foods = await Item.find({
        type: "food",
        ...weatherFilter,
        mealTime: timeTag,
      })
        .sort({ rating: -1 })
        .lean();
    }

    const mapItem = (it) => {
      if (!it) return null;
      const meta = it.metadata || {};
      const infoLink =
        it.orderLink || meta.trailer || meta.spotify || meta.link || "";
      return { ...it, infoLink };
    };

    res.json({
      movies: movies.map(mapItem).filter(Boolean),
      songs: songs.map(mapItem).filter(Boolean),
      foods: foods.map(mapItem).filter(Boolean),
    });
  } catch (error) {
    console.error("❌ Recommend API error:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
