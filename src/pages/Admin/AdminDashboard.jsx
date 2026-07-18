import CreateTask from "./components/CreateTasks.jsx";

function AdminDashboard({ tasks, setTasks }) {
  return (
    <>
      <h1 className="admin-nav">Admin Dashboard</h1>
      <div className="admin-dashboard">
        <div className="dashboard-content">
          <div className="left-panel">
            <CreateTask setTasks={setTasks} />
         </div>
          <div className="right-panel">
            <div className="tasks-header">
              <h2>All Tasks</h2>
              <h2>Total Tasks: {tasks.length}</h2>
            </div>
           <AllTasks 
              tasks={tasks}
              setTasks={setTasks}
           />
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;