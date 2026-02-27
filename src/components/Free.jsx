import icon from "../assets/icon.png";
import super1 from "../assets/super1.png";
import super2 from "../assets/super2.png";
import Card from "./Card";

export default function Free() {
    return <div className="free">
        <div className="container">
            <div className="background">
                <div className="ellipse pink"></div>
                <div className="ellipse green"></div>
            </div>
            <div className="content">
                <div className="image">
                    <img src={icon} alt="icon" />
                </div>
                <h2 className="title">Free NFT for early birds</h2>
                <p className="description">Sign up today and you'll get a free NFT when we launch </p>
            </div>
        </div>
        <div className="cards">
            <div className="card-container" id="card1">
                <Card
                    image={super1}
                    series="Gloop Series"
                    title="Purple Man"
                    price={2.99}
                    tag={23942}
                    time={2}
                />
            </div>
            <div className="card-container" id="card2">
                <Card
                    image={super2}
                    series="Gloop Series"
                    title="Beige Woman"
                    price={3.75}
                    tag={48232}
                    time={4}
                />
            </div>
        </div>
    </div>
}
