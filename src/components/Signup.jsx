import signup from "../assets/signup.png";

export default function Signup() {
    return <div className="sign-up">
        <div className="container">
            <div className="content">
                <p className="sub-title">
                    Launching Soon
                </p>
                <h3 className="title">
                    An NFT like no other
                </h3>
                <p className="description">
                    Don't miss out on the release of our new NFT. Sign up below to recieve updates when we go live.
                </p>
                <button>
                    Sign up
                </button>
            </div>
            <div className="image-container">
                <img src={signup} alt="signup" />
            </div>
            <div className="ellipse pink"></div>
            <div className="ellipse orange"></div>
        </div>
    </div>;
}
