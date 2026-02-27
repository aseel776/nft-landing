import eth1 from "../assets/eth1.png";
import eth2 from "../assets/eth2.png";

export default function Like() {
    return <div className="like">
        <div className="container">
            <div className="card-container">
                <div className="image-container">
                    <img src={eth1} alt="eth" />
                </div>
                <div className="content">
                    <h3 className="title">
                        An NFT like no other
                    </h3>
                    <p className="description">
                        Don't miss out on the release of our new NFT. Sign up below to recieve updates when we go live on 4/12
                    </p>
                    <p className="description">
                        Don't miss out on the release of our new NFT. Sign up below to recieve updates when we go live on 4/12. Don't miss out on the release of our new NFT.
                    </p>
                </div>
            </div>
            <div className="card-container">
                <div className="image-container">
                    <img src={eth2} alt="eth" />
                </div>
                <div className="content">
                    <h3 className="title">
                        An NFT like no other
                    </h3>
                    <p className="description">
                        Don't miss out on the release of our new NFT. Sign up below to recieve updates when we go live on 4/12
                    </p>
                    <p className="description">
                        Don't miss out on the release of our new NFT. Sign up below to recieve updates when we go live on 4/12. Don't miss out on the release of our new NFT.
                    </p>
                </div>
            </div>
        </div>
    </div>;
}
