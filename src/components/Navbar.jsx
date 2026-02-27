import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { ImSun } from "react-icons/im";
import { BsFillMoonFill } from "react-icons/bs";
import logo from "../assets/logo.png"

export default function Navbar() {
    return <nav>
        <div className="brand-container">
            <div className="brnad">
                <img src={logo} alt="logo" />
            </div>
        </div>
        <div className="toggle-container">
            <div className="toggle"></div>
            <div className="mode"></div>
        </div>
        <div className="links-container">
            <ul className="links">
                <li><a href="">Features</a></li>
                <li><a href="">About</a></li>
                <li><a href="">Launch</a></li>
                <li><a href="">Sign Up</a></li>
            </ul>
        </div>
    </nav>;
}
