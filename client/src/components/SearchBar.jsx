import React from "react";

const SearchBar = () => {
  return (
    <div style={styles.box}>
      <input type="date" />
      <input type="date" />
      <input type="number" placeholder="Guests" />
      <button>Search</button>
    </div>
  );
};

const styles = {
  box: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    justifyContent: "center"
  }
};

export default SearchBar;
