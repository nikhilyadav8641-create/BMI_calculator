
import style from "./Button.module.css"
const Button =  ({onClick,text,bmi,noInput}) =>{
    return (
        <div>
            {/* {bmi?"":<h2>Enter the inputs</h2>} */}
        <button type="button" className={`btn btn-success ${style.calBtn}`} onClick={onClick} >{text}</button>
        </div>
    )
}
export default Button