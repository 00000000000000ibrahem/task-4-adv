import Info from '../components/info/Info';
import style from './home3.module.css';

interface Cardconti{
    pic:string;
    price:string;
    desc:string;
    location:string;
}
interface Arraycardconti{
    manycards:Array<Cardconti>
}
const Home3 = () => {
    const cards:Arraycardconti={
        manycards:[
        {
            pic:"pic/rectangle50.png",
            price:"$300000",
            desc:"Luxury Apartment in California",
            location:"1901 Thornridge Cir. Shiloh, Hawaii 81063"
        },
        {
            pic:"pic/rectangle50(1).png",
            // "pic/rectangle50(1).png"
            price:"$300000",
            desc:"Luxury Apartment in California",
            location:"1901 Thornridge Cir. Shiloh, Hawaii 81063",
        },
        {
            pic:"pic/rectangle50(2).png",
            price:"$300000",
            desc:"Luxury Apartment in California",
            location:"1901 Thornridge Cir. Shiloh, Hawaii 81063",
        },
        {
            pic:"pic/rectangle50(3).png",
            price:"$300000",
            desc:"Luxury Apartment in California",
            location:"1901 Thornridge Cir. Shiloh, Hawaii 81063",
        },
        {
            pic:"pic/rectangle51.png",
            price:"$300000",
            desc:"Luxury Apartment in California",
            location:"1901 Thornridge Cir. Shiloh, Hawaii 81063",
        },
        {
            pic:"pic/rectangle52.png",
            price:"$300000",
            desc:"Luxury Apartment in California",
            location:"1901 Thornridge Cir. Shiloh, Hawaii 81063",
        },
    ]
    }
    return (
        <div>
            <Info  header="Most Trending" para="Lorem ipsum dolor sit amet, consectetur adipiscing eli"/>
            <div className={style.father}>
                {cards.manycards.map((card,index)=>(
                    <div className={style.continer} key={index}>
                        <div className={style.img}>
                            <img style={{width:"450px",height:"300px"}} src={card.pic} alt='none'/>
                        </div>
                        <p className={style.price}>{card.price}</p>
                        <p className={style.desc}>{card.desc}</p>
                        <p className={style.location}>{card.location}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home3;
