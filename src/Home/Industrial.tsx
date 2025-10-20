import type React from 'react';
import style from './residential.module.css';
interface Industialpic{
    pic:string;
    button1:React.ReactNode;
    button2:React.ReactNode;
}
interface Industialpicarray{
    manypic:Array<Industialpic>
}
const cards:Industialpicarray={
    manypic:[
        {
            pic:"pic/ind1.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/ind2.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/ind4.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
    ]
}
const Industrial = () => {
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

export default Industrial;
