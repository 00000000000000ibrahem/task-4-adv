import style from './residential.module.css';
interface Commercialpic{
    pic:string;
    button1:React.ReactNode;
    button2:React.ReactNode;
}
interface Commercialialpicarray{
    manypic:Array<Commercialpic>
}
const cards:Commercialialpicarray={
    manypic:[
        {
            pic:"pic/com11.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/com2.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/com3.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
         {
            pic:"pic/com4.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/com5.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/com6.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
    ]
}
const Commercial = () => {
    return (
        <div className={style.parrent}>
            {cards.manypic.map((cards,index)=>{
                return(
                <div className={style.cardcontiner} key={index}>
                    <img className={style.pic} src={cards.pic} alt='none'/>
                    <div className={style.button}>
                        {cards.button1}
                        {cards.button2}
                    </div>
                </div>
            )})}
        </div>
    );
}
export default  Commercial;
