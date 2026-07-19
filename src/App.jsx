import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import GenderCard from "./components/GenderCard";
import Input from "./components/Input";
import ResultCard from "./components/ResultCard";
import Button from "./components/Button";
import "./App.css";
function App() {
  const [gender, setGender] = useState("");
  const selectGender = (event) => {
    console.log(event);
  };

  const [age, setAge] = useState("");
  const ageClick = (event) => {
    console.log(event.target.value);
    setAge(event.target.value);
  };
  const [weight, setWeight] = useState("");
  const weightClick = (event) => {
    console.log(event.target.value);
    setWeight(event.target.value);
  };
  const [height, setHeight] = useState("");
  const heightClick = (event) => {
    console.log(event.target.value);
    setHeight(event.target.value);
  };
  const bmiCalculate = (weight, height) => {
    const heightInMeter = height / 100;
    if (!height || !weight) return 0;
    return (weight / (heightInMeter * heightInMeter)).toFixed(2);
  };
   const [result,setResult]=useState(null)

  const [calculated,setCalculated]=useState(false)
  const buttonClicked = (event) =>{
    if(calculated)
    {
      setAge("")
      setGender("")
      setHeight("")
      setWeight("")
      setResult(null)
      setCalculated(false)
    }
      const bmi = bmiCalculate(weight, height);
  const getbmi = getBMIInfo(Number(bmi));

  setResult({
    bmi,
    category: getbmi.category,
    message: getbmi.message,
    color:getbmi.color,
  });
  setCalculated(true)
  }
  function getBMIInfo(bmi) {
    if (bmi < 18.5) {
      return {
        category: "Underweight",
        color: "#2196F3",
        message: "You should try to gain some healthy weight.",
      };
    }

    if (bmi < 25) {
      return {
        category: "Normal Weight",
        color: "#4CAF50",
        message: "Great! Your weight is within the healthy range.",
      };
    }

    if (bmi < 30) {
      return {
        category: "Overweight",
        color: "#FF9800",
        message: "Try to exercise regularly and eat a balanced diet.",
      };
    }

    return {
      category: "Obese",
      color: "#F44336",
      message: "Consider consulting a healthcare professional.",
    };
  }
  const noInput = (age,weight,height)=>{
    if(age===0 || age ==="" && weight ===0  || weight==="" && height ===0 ||height==="")
      return "Enter the valid Inputs"
    else
      return ""
  }
  return (
    <div className="App">
      <Header></Header>
      <div className="boxInput">
        <GenderCard gender={gender} selectGender={setGender}></GenderCard>
        <Input value={age} onChange={ageClick} unit={"years"}></Input>
        <Input value={weight} onChange={weightClick} unit={"kg"}></Input>
        <Input value={height} onChange={heightClick} unit={"cm"}></Input>
      </div>
      <ResultCard
        bmi={result?.bmi}
        category={result?.category}
        message={result?.message}
        color={result?.color}
      ></ResultCard>
      <Button onClick={buttonClicked} text={calculated?"Calculate again" :"Calculate BMI"} noInput={noInput}></Button>
    </div>
  );
}

export default App;
