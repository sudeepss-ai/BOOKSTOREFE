import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";

const Header = () => {
  const [isToken, setIsToken] = useState(false);
  const [userDP, setUserDP] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let token = localStorage.getItem("token");
    let userData = JSON.parse(localStorage.getItem("user"));
    if (token && userData) {
      setIsToken(true);
      setUserDP(userData.profilePic);
    } else {
      setIsToken(false);
      setUserDP("");
    }
  }, [isToken]);

  const handleLogout = () => {
    localStorage.clear();
    setIsToken(false);
    setUserDP("");
    navigate('/')
  };

  return (
    <>
      <div className="flex m-5 justify-between items-center">
        <img
          className="w-10"
          src="https://openclipart.org/image/800px/svg_to_png/275692/1489798288.png"
          alt=""
        />
        <h1 className="text-4xl font-bold ms-30">BOOK STORE</h1>
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />

          {isToken ? (
            <Dropdown
              inline
              label={
                userDP.length > 0 ? (
                  <img className="w-10 rounded-full" src={userDP} alt="" />
                ) : (
                  <img
                    className="w-10 rounded-full"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF5VP_0_jm5ilyK94H-3yaJv2Jb6zMTr7Qf19z0KnOn5sqX9TIFRSFefp5&s=10"
                    alt=""
                  />
                )
              }
              dismissOnClick={false}
            >
              <DropdownItem>
                <Link to={"/profile"}>Profile</Link>
              </DropdownItem>
              <DropdownItem onClick={handleLogout}>Sign out</DropdownItem>
            </Dropdown>
          ) : (
            <Link to={"/login"} className="border-2 p-2 rounded-md">
              <FontAwesomeIcon icon={faUser} /> Login
            </Link>
          )}
        </div>
      </div>

      <div className="bg-black flex justify-center gap-10 font-medium p-3">
        <Link className="text-white" to={"/"}>
          Home
        </Link>
        <Link className="text-white" to={"/books"}>
          Books
        </Link>
        <Link className="text-white" to={"/career"}>
          Career
        </Link>
        <Link className="text-white" to={"/contact"}>
          Contact
        </Link>
      </div>
    </>
  );
};

export default Header;
