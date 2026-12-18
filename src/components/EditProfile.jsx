import React, { useEffect } from "react";
import {
  Button,
  FileInput,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import { updateProfile } from "../services/AllApi";
const EditProfile = () => {
  const [openModal, setOpenModal] = useState();
  const [preview, setPreview] = useState("");
  const [userData, setUserData] = useState({
    userName: "",
    profilePic: "",
    bio: "",
  });
  const [currentPswd, setCurrentPswd] = useState();
  const [password, setPassword] = useState("");

  useEffect(() => {
    let user = localStorage.getItem("user");
    setUserData(JSON.parse(user));
    setPreview(JSON.parse(user).profilePic);
  }, []);

  const onImageChange = (file) => {
    setPreview(URL.createObjectURL(file));
    setUserData({ ...userData, profilePic: file });
  };

  const onUpdateClick = async () => {
    try {
      if (!currentPswd == "" && !password == "") {
        setUserData({
          ...userData,
          currentPswd: currentPswd,
          password: password,
        });
      }

      let apiResponse = await updateProfile(userData)
      console.log(apiResponse)

    } catch (error) {
      console.log(error);
      toast.error("something went wrong in the server");
    }
  };

  return (
    <>
      <button
        onClick={() => setOpenModal(true)}
        className="text-blue-600 border border-blue-600 rounded p-3 hover:bg-blue-600 hover:text-white"
      >
        <FontAwesomeIcon icon={faPenToSquare} /> Edit
      </button>
      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Edit Profile</ModalHeader>
        <ModalBody className="bg-white">
          <div className="flex flex-col gap-2">
            <label className="text-center" htmlFor="pic">
              <img
                className="mx-auto w-40 rounded-full "
                src={
                  preview
                    ? preview
                    : "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o="
                }
                alt=""
              />
              <input hidden 
                onChange={(e) => onImageChange(e.target.files[0])}
                type="file"
                accept="image/*"
                name=""
                id="pic"
              />
            </label>
            <input
              onChange={(e) =>
                setUserData({ ...userData, userName: e.target.value })
              }
              value={userData.userName}
              className="bg-white border p-2 rounded-md"
              type="text"
              placeholder="Name"
            />
            <input
              onChange={(e) => setCurrentPswd(e.target.value)}
              className="bg-white  border p-2 rounded-md"
              type="password"
              placeholder="Current password"
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white  border p-2 rounded-md"
              type="password"
              placeholder="New password"
            />
            <textarea
              className="bg-white  border p-2 rounded-md"
              rows={3}
              name=""
              onChange={(e) =>
                setUserData({ ...userData, bio: e.target.value })
              }
              value={userData.bio}
              id=""
            ></textarea>
          </div>
        </ModalBody>
        <ModalFooter className="flex justify-center bg-white">
          <Button onClick={onUpdateClick} color={"green"} >
            Update
          </Button>
          <Button color={"red"} onClick={() => setOpenModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default EditProfile;