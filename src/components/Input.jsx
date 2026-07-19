import style from "./Input.module.css"
const Input = ({value,unit,onChange}) =>{
    return <div className={style.inputCard}>
    <input type="number" value={value} onChange={onChange}/>
    <p> in {unit}</p>
    </div>
}
export default Input