import super1 from "../assets/super1.png";
import super2 from "../assets/super2.png";
import super3 from "../assets/super3.png";
import super4 from "../assets/super4.png";
import Card from "./Card";

export default function SuperRare() {
    const data = [
        {
            image: super1,
            series: "Gloop Series",
            title: "Purple Man",
            price: 2.99,
            tag: 23942,
            time: 2,
        },
        {
            image: super2,
            series: "Gloop Series",
            title: "Beige Woman",
            price: 3.75,
            tag: 48232,
            time: 4,
        },
        {
            image: super3,
            series: "Gloop Series",
            title: "Red Man",
            price: 2.99,
            tag: 23940,
            time: 3,
        },
        {
            image: super4,
            series: "Gloop Series",
            title: "Green Woman",
            price: 2.99,
            tag: 48234,
            time: 7,
        }
    ];

    return <div className="super-rare">
        <div className="title-container">
            <h2 className="title">
                LE Super Rare Auction
            </h2>
            <p className="description">
                We have released our four limited edition NFTs early which can be bid on via <a href="#">OpenSea</a>
            </p>
        </div>
        <div className="cards-container">
            {
                data.map(({ image, series, title, price, tag, time }, index) =>
                    <Card
                        key={index}
                        image={image}
                        series={series}
                        title={title}
                        price={price}
                        tag={tag}
                        time={time}
                    />
                )
            }
        </div>
    </div>;
}
