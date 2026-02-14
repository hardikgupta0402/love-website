function QuestionSection({ onFinish }) {

  const handleClick = () => {
    onFinish();
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: "20px" }}>
        Do you miss me?
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <button onClick={handleClick}>Yes</button>
        <button onClick={handleClick}>Obviously yes</button>
        <button onClick={handleClick}>
          Why is this even a question
        </button>
      </div>
    </div>
  );
}

export default QuestionSection;

