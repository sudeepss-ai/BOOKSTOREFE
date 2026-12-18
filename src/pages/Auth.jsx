import React, { useState } from "react";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from "react-router-dom";
import { googleLoginApi, loginUser, registerUser } from "../services/AllApi";
import { toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const Auth = ({ isFromRegister }) => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const clearValues = () => {
    setUserData({
      userName: "",
      password: "",
      email: "",
    });
  };

  const handleRegister = async () => {
    try {
      let apiResponse = await registerUser(userData);
      if (apiResponse.status == 201) {
        toast.success("User registered successfully");
        clearValues();
        navigate("/login");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("api call failed");
    }
  };

  const handleLogin = async () => {
    try {
      let apiResponse = await loginUser(userData);

      if (apiResponse.status == 200) {
        let token = apiResponse.data.token;

        let userData = JSON.stringify(apiResponse.data.user)
        localStorage.setItem('user',userData)

        localStorage.setItem("token", token);
        toast.success("Login successful");
        clearValues();
        if(apiResponse.data.user.userType=="admin"){
          navigate('/admin')
        }else{
          navigate('/')
        } 
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("api call failed");
    }
  };

  const onGoogleLoginClick = async (data) => {
    try {
      let payload = {
        userName: data.name,
        email: data.email,
        profilePic: data.picture,
      };

      let apiResponse = await googleLoginApi(payload);

      if (apiResponse.status == 200) {
        let token = apiResponse.data.token;

        let userData = JSON.stringify(apiResponse.data.user)
        localStorage.setItem('user',userData)

        localStorage.setItem("token", token);
        toast.success("Login successful");
        clearValues();
        if(apiResponse.data.user.userType=="admin"){
          navigate('/admin')
        }else{
          navigate('/')
        }
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("api call failed");
    }
  };

  return (
    <>
      <div
        className="min-h-screen w-full bg-cover bg-center bg-fixed flex flex-col justify-center items-center px-4 py-8"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1610072175216-df383b91b89d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-5 text-black font-serif">
          BOOK STORE
        </h1>

        <div className="bg-[#101827] text-white w-full max-w-lg p-8 md:p-11 shadow-xl">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full border border-white flex items-center justify-center">
              <FontAwesomeIcon className="text-4xl" icon={faUser} />
            </div>
          </div>

          <h2 className="text-3xl text-center font-serif mb-8">
            {isFromRegister ? "Register" : "Login"}
          </h2>

          {isFromRegister && (
            <input
              onChange={(e) =>
                setUserData({ ...userData, userName: e.target.value })
              }
              value={userData.userName}
              placeholder="Username"
              className="w-full bg-white text-black px-3 py-3 rounded-md mb-5 outline-none"
            />
          )}

          <input
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
            value={userData.email}
            placeholder="Email Id"
            className="w-full bg-white text-black px-3 py-3 rounded-md mb-5 outline-none"
          />

          <input
            type="password"
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
            value={userData.password}
            placeholder="password"
            className="w-full bg-white text-black px-3 py-3 rounded-md outline-none"
          />

          <div className="flex justify-between text-xs mt-3 mb-5">
            <p className="text-yellow-400">
              *Never share your password with others
            </p>
          </div>

          {isFromRegister ? (
            <button
              onClick={handleRegister}
              className="w-full bg-green-700 hover:bg-green-800 py-3 rounded-md text-lg font-serif"
            >
              Register
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className="w-full bg-green-700 hover:bg-green-800 py-3 rounded-md text-lg font-serif"
            >
              Login
            </button>
          )}

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 border-t border-dashed"></div>
            <span>or</span>
            <div className="flex-1 border-t border-dashed"></div>
          </div>

          <GoogleLogin
            onSuccess={(credentialResponse) => {
              console.log(credentialResponse);
              const decoded = jwtDecode(credentialResponse.credential);
              onGoogleLoginClick(decoded);
            }}
            onError={() => {
              console.log("Login Failed");
            }}
          />

          {isFromRegister ? (
            <p className="text-center mt-6 font-serif">
              Are you already a User ?
              <Link
                to={"/login"}
                href="#"
                className="text-blue-400 underline ml-3"
              >
                Login
              </Link>
            </p>
          ) : (
            <p className="text-center mt-6 font-serif">
              Are you a New User ?
              <Link
                to={"/register"}
                href="#"
                className="text-blue-400 underline ml-3"
              >
                Register
              </Link>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Auth;
