import { Link } from "react-router-dom";
import "./header.css";

function Header(){
    return(
        <div className="header">
            <Link to="/" className="xxx"> Новости </Link> &nbsp;
            <Link to="/contacts" className="xxx"> Контакты </Link> &nbsp;
            <Link to="/about" className="xxx"> О проекте </Link> &nbsp;
        </div>
    );
}

export default Header;