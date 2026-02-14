import { useState } from "react";

function EmotionalSection({ onNext }) {
  const [opened, setOpened] = useState(false);

  const handleClick = () => {
    setOpened(true);

    setTimeout(() => {
      onNext();
    }, 2000);
  };

  return (
    <div className="card">
      <h4 style={{ marginBottom: "15px" }}>For you 🤍</h4>

      {!opened && (
        <button onClick={handleClick}>
          Open when you are sad
        </button>
      )}

      {opened && (
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Always there for you.
        </p>
      )}
    </div>
  );
}

export default EmotionalSection;
