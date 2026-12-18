import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import {
  faCircleCheck,
  faPenToSquare,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, ButtonGroup } from "flowbite-react";
import Footer from "../components/Footer";
import SellBook from "../components/SellBook";
import BookStatus from "../components/BookStatus";
import PurchaseHistory from "../components/PurchaseHistory";
import EditProfile from "../components/EditProfile";

const Profile = () => {

  const [isToken, setIsToken] = useState(false);
    const [userDP, setUserDP] = useState("");
    const [userName, setUserName] = useState("")

    const [activeTab,setActiveTab] = useState("sell")
  
    useEffect(() => {
      let token = localStorage.getItem("token");
      let userData = JSON.parse(localStorage.getItem("user"));
      if (token && userData) {
        setIsToken(true);
        setUserDP(userData.profilePic);
        setUserName(userData.userName)
      } else {
        setIsToken(false);
        setUserDP("");
      }
    }, [isToken]);

  return (
    <div>
      <Header />
      <div className="bg-black" style={{ height: "200px" }}></div>
      <div
        className="bg-white p-3 "
        style={{
          width: "230px",
          height: "230px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-130px",
        }}
      >
        <img className="w-100 rounded-full" src={userDP} alt="" />
      </div>
      <div className="flex justify-between px-20 mt-5">
        <p className="flex justify-center items-center">
          <span className="text-3xl ">{userName}</span>
          <FontAwesomeIcon
            className="text-blue-500 ms-3 mt-2"
            icon={faCircleCheck}
          />
        </p>
        <div className="flex justify-end mt-5 md:mt-0">
         <EditProfile/>
        </div>
      </div>
      <p className="md:px-20 px-5 my-5 text-justify">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum
        dignissimos nam voluptas, architecto totam voluptatem qui consequatur
        explicabo asperiores illum dolorem non sequi ipsam vero! Dolore cum
        aliquid amet recusandae? Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Esse culpa ratione a voluptates natus magni eius
        consequuntur velit sint commodi ipsum fuga nulla, dignissimos officiis
        aut cum quos dolore alias.
      </p>
      <div className="px-40">
        <div className="flex justify-center items-center my-5">
          <ButtonGroup className="border-b border-gray-200">
            <Button onClick={()=>setActiveTab('sell')} className="px-5 py-3 text-blue-600 dark:bg-white border border-gray-200 border-b-0 rounded-t-md font-medium focus:ring-0 [&:hover]:bg-white">
              Sell Book
            </Button>

            <Button onClick={()=>setActiveTab('status')} className="px-5 py-3 text-black dark:bg-white border-0 font-medium focus:ring-0 [&:hover]:bg-white">
              Book Status
            </Button>

            <Button onClick={()=>setActiveTab('purchase')} className="px-5 py-3 text-black dark:bg-white border-0 font-medium focus:ring-0 [&:hover]:bg-white">
              Purchase History
            </Button>
          </ButtonGroup>
        </div>
        <div>
          {activeTab === 'sell' && <SellBook/>}
          {activeTab === 'status' && <BookStatus/>}
          {activeTab === 'purchase' && <PurchaseHistory/>}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;