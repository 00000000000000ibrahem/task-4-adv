import type React from "react";
import Info from "../components/info/Info";
import style from "./Home1.module.css"
import { TbHomeHand } from "react-icons/tb";
import { TbHomeSearch } from "react-icons/tb";
import { MdOutlineAddHome } from "react-icons/md";
interface Cardconti{
    icon:React.ReactNode;
    title:string;
    paragraph:string;
}
interface Arraycardconti{
    manycards:Array<Cardconti>
}
const Home1 = () => {
    const cards:Arraycardconti={
        manycards:[
            {
            icon:<p className={style.icon}><TbHomeSearch /></p>,
            title:"Search Apartment",
            paragraph:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae."
        },
        {
            icon:<p className={style.icon}><TbHomeHand /></p>,
            title:"Select Apartment",
            paragraph:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae."
        },
        {
            icon:<p className={style.icon}><MdOutlineAddHome /></p>,
            title:"Confirm Apartment",
            paragraph:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae."
        },
        ]
    }
        
    return (
        <div><Info header="  How it Works" para="Lorem ipsum dolor sit amet, consectetur adipiscing eli"/>
        <div className={style.father}>
            {cards.manycards.map((card,index)=>(
                <div className={style.parrent} key={index}>
                    <p>{card.icon}</p>
                    <p className={style.para2}>{card.title}</p>
                    <p className={style.para3}>{card.paragraph}</p>
                </div>
            ))
            }
        </div>
        </div>
    );
}

export default Home1;
