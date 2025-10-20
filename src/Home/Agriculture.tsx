import React from 'react';
import style from './residential.module.css';
interface Agriculturepic{
    pic:string;
    button1:React.ReactNode;
    button2:React.ReactNode;
}
interface Agriculturepicarray{
    manypic:Array<Agriculturepic>
}
const cards:Agriculturepicarray={
    manypic:[
        {
            pic:"pic/agr1.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/agr2.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/agr3.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
         {
            pic:"pic/agr4.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/agr5.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
        {
            pic:"pic/agr6.jpg",
            button1:<button className={style.button11}><span className={style.button1}>Featured</span></button>,
            button2:<button className={style.button22}><span className={style.button1}>3D</span></button>,
        },
    ]
}
const Agriculture = () => {
    return (
         <div className={style.parrent}>
            {cards.manypic.map((cards,index)=>{
                return(
                <div className={style.cardcontiner} key={index}>
                    <img className={style.pic} src={cards.pic} alt='none' />
                    <div className={style.button}>
                        {cards.button1}
                        {cards.button2}
                    </div>
                </div>
            )})}
        </div>
    );
}

export default Agriculture;
