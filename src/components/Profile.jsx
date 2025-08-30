// Profile.jsx
import React from "react";

const Profile = ({ name, age, city }) => {
  return (
    <div
      style={{
        maxWidth: "300px",
        margin: "20px auto",
        padding: "20px",
        border: "2px solid #0d6efd",
        borderRadius: "12px",
        textAlign: "center",
        backgroundColor: "#e7f1ff",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "10px" }}>
        {name}
      </h2>
      <p style={{ fontSize: "16px", marginBottom: "5px" }}>Age: {age}</p>
      <p style={{ fontSize: "16px" }}>City: {city}</p>
    </div>
  );
};

// Default props
Profile.defaultProps = {
  name: "John Doe",
  age: 25,
  city: "New York",
};

export default Profile;
