import { useState } from "react";
import "./RoomFilters.css";

const RoomFilters = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    guests: "",
    rating: "",
    amenity: ""
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    onFilter(filters);
  };

  const resetFilters = () => {
    const empty = {
      minPrice: "",
      maxPrice: "",
      guests: "",
      rating: "",
      amenity: ""
    };
    setFilters(empty);
    onFilter(empty);
  };

  return (
    <div className="filters">
      <input name="minPrice" placeholder="Min Price" onChange={handleChange} />
      <input name="maxPrice" placeholder="Max Price" onChange={handleChange} />
      <input name="guests" placeholder="Guests" onChange={handleChange} />

      <select name="rating" onChange={handleChange}>
        <option value="">Rating</option>
        <option value="4">4+ Stars</option>
        <option value="3">3+ Stars</option>
      </select>

      <select name="amenity" onChange={handleChange}>
        <option value="">Amenity</option>
        <option value="Free WiFi">Free WiFi</option>
        <option value="AC">AC</option>
        <option value="Breakfast">Breakfast</option>
      </select>

      <button onClick={applyFilters}>Apply</button>
      <button onClick={resetFilters}>Reset</button>
    </div>
  );
};

export default RoomFilters;
