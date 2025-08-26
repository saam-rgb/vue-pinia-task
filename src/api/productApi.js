import api from "./api";

export const getProduct=()=> api.get('/products');
export const getSingleProduct=(id)=> api.get(`/products/${id}`);
export const postProduct=(product)=> api.post('/products',product);
export const updateProduct=(id)=> api.put(`/products/${id}`);
export const deleteProduct=(id)=> api.delete(`/products/${id}`);
