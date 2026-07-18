
import style from "./Button.module.css"
const Button =  ({onClick,text}) =>{
    return (
        <button type="button" className={`btn btn-success ${style.calBtn}`} onClick={onClick}  >{text}</button>
    )
}
export default Button