import { BsFacebook, BsInstagram, BsTiktok, BsTwitter } from "react-icons/bs";
import logo from "../assets/logo.png";

export default function Footer() {
    const links = [
        {
            title: 'About',
            data: ['About', 'Terms', 'Legal']
        },
        {
            title: 'NFT',
            data: ['OpenSea', 'Maker', 'Learn']
        },
        {
            title: 'Contact',
            data: ['Press', 'Support']
        },
        {
            title: 'Social',
            data: ['Twitter', 'Instagram']
        }
    ];

    const socialLinks = [
        <BsFacebook />,
        <BsTwitter />,
        <BsInstagram />,
        <BsTiktok />,
    ];

    return <div className="footer">
        <div className="container">
            <div className="brand-container">
                <div className="image-container">
                    <img src={logo} alt="logo" />
                </div>
                <p className="description">
                    Exclusive NFT Collection
                </p>
                <div className="social-container">
                    {socialLinks.map((icon) =>
                        <a href="#">{icon}</a>
                    )}
                </div>
            </div>
            <div className="links-container">
                <ul className="links">
                    {links.map((link) =>
                        <li className="link">
                            <h4 className="link-title">
                                {link.title}
                            </h4>
                            <ul className="sub-links">
                                {link.data.map((subLink) =>
                                    <li className="sub-link">
                                        <a href="#">{subLink}</a>
                                    </li>
                                )}
                            </ul>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    </div>;
}
