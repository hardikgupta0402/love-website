import { useState } from "react";

function PasswordPage({ onUnlock }) {
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (password === "love") {
      onUnlock();
    } else {
      alert("Wrong password 🤍");
    }
  };

  return (
    <div className="card">
      <h2>Enter the secret password 🤍</h2>

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input"
      />

      <button onClick={handleSubmit}>
        Unlock
      </button>
    </div>
  );
}

export default PasswordPage;
