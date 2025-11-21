# Thực hiện
21120578
Trần Minh Triết

# Personal Task Manager

Ứng dụng quản lý công việc cá nhân (Personal Task Manager) sử dụng .NET 8 Web API và React (Vite).

## 1. Yêu cầu hệ thống (Prerequisites)
* .NET SDK 8.0
* Node.js (v18 trở lên)
* MySQL Server (Port 3306)

## 2. Cấu hình Database (MySQL)
Trước khi chạy Backend, cần đảm bảo MySQL đang chạy và cấu hình chuỗi kết nối:

1.  Mở file `TaskApi/appsettings.json`.
2.  Kiểm tra `ConnectionStrings`:
    ```json
    "ConnectionStrings": {
      "DefaultConnection": "server=127.0.0.1;port=3306;database=PersonalTaskManager;user=root;password=YOUR_PASSWORD;"
    }
    ```
    *(Nếu dùng XAMPP/DBngin mặc định thì password để trống).*

## 3. Hướng dẫn chạy Backend (.NET API)
1.  Mở Terminal tại thư mục `TaskApi`.
2.  Chạy lệnh tạo Database (nếu chưa có):
    ```bash
    dotnet ef database update
    ```
3.  Chạy dự án:
    ```bash
    dotnet run
    ```
* **Backend Port:** `http://localhost:5248`
* **Swagger UI:** `http://localhost:5248/swagger`

## 4. Hướng dẫn chạy Frontend (React Client)
1.  Mở Terminal tại thư mục `task-client`.
2.  Cài đặt thư viện (lần đầu chạy):
    ```bash
    npm install
    ```
3.  Cấu hình API:
    * File cấu hình nằm tại: `src/api.js`
    * Mặc định trỏ về: `http://localhost:5248/api/tasks`
4.  Chạy dự án:
    ```bash
    npm run dev
    ```
* **Frontend Port:** `http://localhost:5173` (hoặc port Vite cấp ngẫu nhiên)

## 5. Công nghệ sử dụng
* **Backend:** ASP.NET Core Web API (.NET 8), Entity Framework Core, MySQL Connector (Pomelo).
* **Frontend:** ReactJS, Vite, Axios, Date-fns.
* **Database:** MySQL.