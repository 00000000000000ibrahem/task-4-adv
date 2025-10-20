import type React from 'react';
import style from './residential.module.css';
interface Residentialpic{
    pic:string;
    button1:React.ReactNode;
    button2:React.ReactNode;
}
interface Residentialpicarray{
    manypic:Array<Residentialpic>
}
const cards:Residentialpicarray={
    manypic:[
        {
            pic:"pic/image 03.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/card 02.png",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/card 03.png",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
    ]
}
const Residential = () => {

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

export default Residential;
