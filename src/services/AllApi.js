import { BaseURL } from "./BaseURL";
import AxiosConfig from "./AxiosConfig";

const appendTokenWithMult = ()=>{
  let token = localStorage.getItem('token')
  let headers ={
    authorization:`Bearer ${token}`,
    'content-Type':'multipart/form-data'
  }
  return headers
}

const appendToken = ()=>{
  let token = localStorage.getItem('token')
  let headers ={
    authorization:`Bearer ${token}`,
  }
  return headers
}

export const registerUser = async (reqBody) => {
  return await AxiosConfig("post", `${BaseURL}/register`, reqBody);
};

export const loginUser = async (reqBody) => {
  return await AxiosConfig("post", `${BaseURL}/login`, reqBody);
};

export const googleLoginApi = async (reqBody) => {
  return await AxiosConfig("post", `${BaseURL}/googleLogin`, reqBody);
};

export const updateProfile = async(reqBody)=>{
  return await AxiosConfig('patch',`${BaseURL}/updateProfile`,reqBody,appendTokenWithMult())
}

export const addBook = async(reqBody)=>{
  return await AxiosConfig('post',`${BaseURL}/addBook`,reqBody,appendTokenWithMult())
}

export const getAllBooks = async()=>{
  return await AxiosConfig('get',`${BaseURL}/getAllBooks`,"",appendToken())
}

export const getSingleBook = async(id)=>{
    return await AxiosConfig ('get',`${BaseURL}/${id}/getBook`,"",appendToken())
}

export const getLimitedBooks = async()=>{
    return await AxiosConfig('get',`${BaseURL}/getLimitedBooks`,"")
}

export const buyBook = async(id)=>{
    return await AxiosConfig('patch',`${BaseURL}/${id}/buyBook`,"",appendToken())
}

export const getUserBoughtBooks = async()=>{
  return await AxiosConfig('get',`${BaseURL}/getUserBoughtBooks`,"",appendToken())
}

export const getBookStatus = async()=>{
  return await AxiosConfig('get',`${BaseURL}/getBookStatus`,"",appendToken())
}

export const deleteBook = async(id)=>{
  return await AxiosConfig('delete',`${BaseURL}/${id}/deleteBook`,{},appendToken())
}

export const getAllUsers = async()=>{
  return await AxiosConfig('get',`${BaseURL}/getAllUsers`,"",appendToken())
}

export const deleteUser = async(id)=>{
  return await AxiosConfig('delete',`${BaseURL}/${id}/deleteUser`,{},appendToken())
} 