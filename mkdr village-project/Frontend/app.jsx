import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]); // ✅ FIXED

  const handleSearch = async (value: string) => {
    setQuery(value);

    if (!value || value.length < 2) {
      setResults([]);
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:3000/v1/autocomplete?q=${encodeURIComponent(value)}`
      );

      const data = await res.json();

      if (data && Array.isArray(data.data)) {
        setResults(data.data);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.log("Error:", error);
      setResults([]);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Village Search 🔍</h2>

      <input
        type="text"
        placeholder="Type village name..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <ul>
        {results.map((item, index) => (
          <li key={item?.value || index}>
            {item?.label || "No name"} - {item?.fullAddress || "No address"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;