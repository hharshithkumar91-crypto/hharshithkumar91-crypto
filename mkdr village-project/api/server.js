// import express
const express = require("express");

// create app
const app = express();

// load village data
const data = require("./villages.json");

// HOME API
app.get("/", (req, res) => {
  res.send("My Village API is working 🚀");
});

// GET ALL VILLAGES (with optional search)
app.get("/v1/villages", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q : "";
  let result = data;
  if (q) {
    result = data.filter(v =>
      typeof v.village === "string" && v.village.toLowerCase().includes(q.toLowerCase())
    );
  }
  res.json({
    success: true,
    count: result.length,
    data: result
  });
});

// SEARCH API (FIXED ✅)
app.get("/v1/search", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q : "";

  if (!q) {
    return res.json({
      success: false,
      message: "Please provide search query"
    });
  }

  // filter data
  const result = data.filter(v =>
    typeof v.village === "string" && v.village.toLowerCase().includes(q.toLowerCase())
  );

  res.json({
    success: true,
    count: result.length,
    data: result
  });
});

// AUTOCOMPLETE API 🔥
app.get("/v1/autocomplete", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q : "";

  if (!q) {
    return res.json({
      success: false,
      message: "Please provide query"
    });
  }

  const result = data
    .filter(v =>
      typeof v.village === "string" && v.village.toLowerCase().includes(q.toLowerCase())
    )
    .slice(0, 10)
    .map(v => ({
      value: v.id,
      label: v.village,
      fullAddress: `${v.village}, ${v.subDistrict}, ${v.district}, ${v.state}, ${v.country}`,
      hierarchy: {
        village: v.village,
        subDistrict: v.subDistrict,
        district: v.district,
        state: v.state,
        country: v.country
      }
    }));

  res.json({
    success: true,
    count: result.length,
    data: result
  });
});

// START SERVER (ALWAYS LAST)
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});