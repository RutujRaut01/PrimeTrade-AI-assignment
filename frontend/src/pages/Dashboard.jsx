import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const { user } = useContext(AuthContext);

    const fetchTasks = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('/api/tasks', config);
            setTasks(data);
        } catch (error) {
            console.error('Error fetching tasks', error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [user]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post(
                '/api/tasks',
                { title, description },
                config
            );
            setTitle('');
            setDescription('');
            fetchTasks();
        } catch (error) {
            console.error('Error creating task', error);
        }
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`/api/tasks/${id}`, config);
                fetchTasks();
            } catch (error) {
                console.error('Error deleting task', error);
            }
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.put(`/api/tasks/${id}`, { status }, config);
            fetchTasks();
        } catch (error) {
            console.error('Error updating task', error);
        }
    };

    return (
        <div>
            <h1>Dashboard</h1>
            <div className="card">
                <h3>Create Task</h3>
                <form onSubmit={handleCreateTask}>
                    <input
                        type="text"
                        placeholder="Task Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button type="submit">Add Task</button>
                </form>
            </div>

            <div className="task-list">
                {tasks.map((task) => (
                    <div key={task._id} className="task-item">
                        <div>
                            <h3>{task.title}</h3>
                            <p>{task.description}</p>
                            <small>
                                Status:
                                <span className={`status-badge status-${task.status}`}>
                                    {task.status}
                                </span>
                            </small>
                            {user.role === 'admin' && <p>User: {task.user?.name}</p>}
                        </div>
                        <div className="task-actions">
                            <button onClick={() => handleUpdateStatus(task._id, 'pending')}>Pending</button>
                            <button onClick={() => handleUpdateStatus(task._id, 'in-progress')}>In Progress</button>
                            <button onClick={() => handleUpdateStatus(task._id, 'completed')}>Completed</button>
                            <button onClick={() => handleDeleteTask(task._id)} style={{ backgroundColor: '#c0392b' }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
