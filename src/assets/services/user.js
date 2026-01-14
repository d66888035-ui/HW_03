import axios from "axios";

const API = "https://696392e02d146d9f58d3caea.mockapi.io/Users";

const service = {
  get: (id) => axios(id ? `${API}/${id}` : API).then((response) => response),
  put: (id, obj) => axios.put(`${API}/${id}`, obj),
  delete: (id) => axios.delete(`${API}/${id}`).then((response) => response),
  post: (obj) => axios.post(API, obj).then((response) => response),
};

export default service;
