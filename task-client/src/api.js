import axios from 'axios';


const API_URL = "http://localhost:5248/api/tasks"; 

// Hàm lấy danh sách task (có hỗ trợ lọc theo status) [cite: 31, 38]
export const getTasks = async (status) => {
    const url = status && status !== "Tất cả" ? `${API_URL}?status=${status}` : API_URL;
    const response = await axios.get(url);
    return response.data;
};

// Hàm thêm task mới [cite: 34]
export const addTask = async (task) => {
    return await axios.post(API_URL, task);
};

// Hàm cập nhật task (dùng cho sửa nội dung hoặc đổi trạng thái) [cite: 36]
export const updateTask = async (id, task) => {
    return await axios.put(`${API_URL}/${id}`, task);
};

// Hàm xóa task [cite: 37]
export const deleteTask = async (id) => {
    return await axios.delete(`${API_URL}/${id}`);
};