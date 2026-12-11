import {useState, useEffect} from 'react'
import "./Nav.css"

function Nav() {
  const [show, handleShow] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        handleShow(true);
      } else handleShow(false);
    });
    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);
  return (
    <div className={`nav ${show && 'nav__black'}`}> 
        <div className="nav__contents">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix Logo" className="nav__logo" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/37/Netflix_smiley_face_avatar.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="Netflix Avatar" className="nav__avatar" />
        </div>
    </div>
  )
}

export default Nav