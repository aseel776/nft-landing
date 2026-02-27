import { BsArrowRight } from "react-icons/bs";
import release1 from "../assets/release1.png";
import release2 from "../assets/release2.png";
import Card from "./Card";

export default function Release() {
    return <div className="release">
        <div className="container orange">
            <div className="content">
                <div className="title-container">
                    <h2 className="title">Initial Release 4/12</h2>
                </div>
                <div className="description-container">
                    <p className="desc1">
                        We have released our four limited edition NFTs early which can be bid on via <a href="#">OpenSea</a>.
                    </p>
                    <p className="desc2">
                        Those will be the only four of these NFTs we ever make, so be sure not to miss out!
                    </p>
                    <p className="desc3">
                        50% of the proceeds go to charity.
                    </p>
                </div>
                <button>Check them out <BsArrowRight /></button>
            </div>
            <div className="image-container">
                <img src={release1} alt="release" />
            </div>
            <div className="ellipse pink"></div>
        </div>
        <div className="container green">
            <div className="card-container">
                <Card
                    image={release2}
                    series="Gloop Series"
                    title="Beige"
                    price={2.99}
                    tag={48233}
                    time={2}
                />
            </div>
            <div className="ellipse orange"></div>
            <div className="content">
                <div className="title-container">
                    <h2 className="title">Initial Release 4/12</h2>
                </div>
                <div className="description-container">
                    <p className="desc1">
                        We have released our four limited edition NFTs early which can be bid on via <a href="#">OpenSea</a>.
                    </p>
                    <p className="desc2">
                        Those will be the only four of these NFTs we ever make, so be sure not to miss out!
                    </p>
                    <p className="desc3">
                        50% of the proceeds go to charity.
                    </p>
                </div>
                <button>Check them out <BsArrowRight /></button>
            </div>
        </div>
    </div>
}
