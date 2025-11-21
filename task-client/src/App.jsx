import { useState, useEffect } from 'react';
import { getTasks, addTask, updateTask, deleteTask } from './api';
import { format } from 'date-fns'; // Thư viện format ngày tháng
import './App.css';

function App() {
  // Khai báo các biến trạng thái (State) [cite: 30]
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("Tất cả");
  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState("");

  // 1. Tải danh sách task khi trang web vừa mở hoặc khi đổi bộ lọc [cite: 35, 38]
  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const fetchTasks = async () => {
    try {
      const data = await getTasks(filter);
      setTasks(data);
    } catch (error) {
      console.error("Lỗi không gọi được API (Kiểm tra Backend đã chạy chưa?)", error);
    }
  };

  // 2. Xử lý thêm task mới [cite: 34]
  const handleAdd = async () => {
    if (!newTask) return alert("Vui lòng nhập tên công việc!");
    
    const taskData = {
      title: newTask,
      dueDate: dueDate ? new Date(dueDate) : null,
      status: "Đang làm" // Mặc định trạng thái ban đầu
    };

    await addTask(taskData);
    
    // Reset form và load lại danh sách
    setNewTask("");
    setDueDate("");
    fetchTasks();
  };

  // 3. Xử lý xóa task [cite: 37]
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa không?")) {
      await deleteTask(id);
      fetchTasks();
    }
  };

  // 4. Xử lý đổi trạng thái (Đang làm <-> Hoàn thành) [cite: 36]
  const toggleStatus = async (task) => {
    const newStatus = task.status === "Đang làm" ? "Hoàn thành" : "Đang làm";
    // Gọi API cập nhật, giữ nguyên các thông tin khác, chỉ đổi status
    await updateTask(task.id, { ...task, status: newStatus });
    fetchTasks();
  };

  return (
    <div className="container">
      <h1>Màn hình quản lý task cá nhân</h1>

      {/* Khu vực nhập liệu (Input + Date + Add Button) [cite: 8, 12] */}
      <div className="input-group">
        <input 
          className="input-task" 
          type="text" 
          placeholder="Nhập tên công việc..." 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <input 
          className="input-date"
          type="date" 
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button className="btn-add" onClick={handleAdd}>Add</button>
      </div>

      {/* Khu vực bộ lọc (Dropdown) [cite: 10, 38] */}
      <div className="filter-group">
        <select 
          className="filter-select" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="Tất cả">Tất cả</option>
          <option value="Đang làm">Đang làm</option>
          <option value="Hoàn thành">Hoàn thành</option>
        </select>
      </div>

      {/* Bảng hiển thị danh sách [cite: 13, 14, 15] */}
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Due-date</th>
            <th>Status</th>
            <th style={{textAlign: 'center'}}>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              {/* Tên task */}
              <td style={{ 
                textDecoration: task.status === 'Hoàn thành' ? 'line-through' : 'none',
                color: task.status === 'Hoàn thành' ? '#94a3b8' : 'inherit'
              }}>
                {task.title}
              </td>
              
              {/* Ngày hết hạn (Format lại cho đẹp) [cite: 17, 20] */}
              <td>
                {task.dueDate ? format(new Date(task.dueDate), 'dd/MM/yyyy') : '-'}
              </td>
              
              {/* Trạng thái (Badge màu) [cite: 18, 21] */}
              <td>
                <span 
                  className={`badge ${task.status === 'Hoàn thành' ? 'badge-done' : 'badge-doing'}`}
                  onClick={() => toggleStatus(task)}
                  style={{cursor: 'pointer', userSelect: 'none'}}
                >
                  {task.status}
                </span>
              </td>

              {/* Nút xóa [cite: 4] */}
              <td style={{textAlign: 'center'}}>
                <button 
                  className="action-btn btn-delete" 
                  onClick={() => handleDelete(task.id)}
                  title="Xóa công việc"
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
          
          {/* Hiển thị khi không có dữ liệu */}
          {tasks.length === 0 && (
            <tr>
              <td colSpan="4" style={{textAlign: 'center', color: '#94a3b8', padding: '20px'}}>
                Chưa có công việc nào được tạo.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;