using TaskApi.Models;
using TaskApi.Repositories;

namespace TaskApi.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _repository;

        public TaskService(ITaskRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<TaskItem>> GetTasksAsync(string? status)
        {
            var tasks = await _repository.GetAllAsync();
            
            // Logic lọc theo trạng thái
            if (!string.IsNullOrEmpty(status) && status != "Tất cả")
            {
                return tasks.Where(t => t.Status == status);
            }
            
            return tasks;
        }

        public async Task<TaskItem?> GetTaskByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task AddTaskAsync(TaskItem task)
        {
            // Logic nghiệp vụ: Mặc định là "Đang làm" nếu người dùng không chọn
            if (string.IsNullOrEmpty(task.Status)) 
            {
                task.Status = "Đang làm";
            }
            await _repository.AddAsync(task);
        }

        public async Task UpdateTaskAsync(int id, TaskItem task)
        {
            var existingTask = await _repository.GetByIdAsync(id);
            if (existingTask != null)
            {
                existingTask.Title = task.Title;
                existingTask.DueDate = task.DueDate;
                existingTask.Status = task.Status;
                await _repository.UpdateAsync(existingTask);
            }
        }

        public async Task DeleteTaskAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
    }
}