import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const fetchUsers = async () => {
  const { data } = await client.get("/");
  return data;
};

export const createUser = async (payload) => {
  const { data } = await client.post("/", payload);
  return data;
};

export const updateUser = async (id, payload) => {
  const { data } = await client.put(`/${id}`, payload);
  return data;
};

export const deleteUser = async (id) => {
  const { data } = await client.delete(`/${id}`);
  return data;
};

export default client;
