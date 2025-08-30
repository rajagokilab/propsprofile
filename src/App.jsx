// App.jsx
import React from "react";
import Profile from "./components/Profile";

const App = () => {
  return (
    <div>
      {/* Using custom props */}
      <Profile name="Alice Smith" age={28} city="London" />
      
      {/* Using default props */}
      <Profile />
    </div>
  );
};

export default App;
