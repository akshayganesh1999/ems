import axios from "axios"

const base_url="http://localhost:5173"

export const addEmployeeApi = async (data) => {
    return await axios.post(`${base_url}/addemployee`, data)
}

export const getEmployeesApi = async () => {
    return await axios.get(`${base_url}/employees`)
}

export const deleteEmployeesApi = async (id) => {
    return await axios.delete(`${base_url}/delemployee/${id}`)
}

export const updateEmployeesApi = async (id, data) => {
    return await axios.put(`${base_url}/updateemployee/${id}`,data)
}