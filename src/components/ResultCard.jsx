const ResultCard = ({ bmi, category, message ,color}) => {
  return (
    <div className="result_card">
      <h2>Your BMI</h2>

      <h1>{bmi || "--"}</h1>

      <h3>{category || ""}</h3>

      <p style={{color}}>{message || ""}</p>
    </div>
  );
};

export default ResultCard;