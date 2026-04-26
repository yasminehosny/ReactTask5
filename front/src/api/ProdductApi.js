import axios from "axios";


const BASE_URL = "http://localhost:3000/products";



export const getAllProduct = async () => {
  return await axios.get(BASE_URL);
};


export const getProductById = async (id) => {
  return await axios.get(`${BASE_URL}/${id}`);
};



export const addProduct = async (product) => {
  return await axios.post(BASE_URL, product);
};


export const deleteProduct = async (id) => {
  return await axios.delete(`${BASE_URL}/${id}`);
};



export const updateProduct = async (id, product) => {
  return await axios.put(`${BASE_URL}/${id}`, product);
};