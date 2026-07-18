import { FaFemale, FaMale } from "react-icons/fa";
import style from "./GenderCard.module.css";

const GenderCard = ({ gender, selectGender }) => {
  return (
    <div className={style.genderContainer}>

      <div className={style.iconRow}>
        <div
          className={`${style.card} ${
            gender === "Male" ? style.active : ""
          }`}
          onClick={() => selectGender("Male")}
        >
          <FaMale className={style.icon} />
        </div>

        <div
          className={`${style.card} ${
            gender === "Female" ? style.active : ""
          }`}
          onClick={() => selectGender("Female")}
        >
          <FaFemale className={style.icon} />
        </div>
      </div>

      <h3>{gender ? gender : "Gender"}</h3>

    </div>
  );
};

export default GenderCard;