import logo from '../assets/logo.png';
import '../index.css';

const NavBar = () => {
    return ( 
        <div className="navbar">
            <div className="logo">
                  <img src={ logo } alt="logo_image"  width="50px"/>
            </div>
            <div className="link">
                <a href="#">Home</a>
                <a href="#">Available cars</a>
                <a href="#">booking Now</a>
                <a href="#">About us</a>
                <a href="#">contact us</a>
            </div>
        </div>
     );
}
 
export default NavBar;