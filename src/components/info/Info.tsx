import style from "./info.module.css"
interface Propsinfo{
    header:string;
    para:string;
}
const Info = (props:Propsinfo) => {
    return (
        <div className={style.parrent}>
            <p className={style.para1}>{props.header}</p>
            <p className={style.para2}>{props.para}</p>
        </div>
    );
}

export default Info;
