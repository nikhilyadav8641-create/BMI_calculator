import style from "./Input.module.css"
const Input = ({unit,onChange}) =>{
    return <div className={style.inputCard}>
    <input type="number"  onChange={onChange}/>
    <p> in {unit}</p>
    </div>
}
export default Input