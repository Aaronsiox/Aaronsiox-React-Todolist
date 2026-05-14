import React, { useState } from "react";
const TaskItem = (taskprops) => {
	const [hover, setHover] = useState(!true)
	return <li key={taskprops.id} className="list-group-item d-flex justify-content-between align-items-center" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
		{taskprops.text}

		{(hover && <button
			className="btn btn-danger btn-sm"
			onClick={() => taskprops.onDelete(taskprops.id)}
		>
			<i className="fa-solid fa-trash-can"></i>
		</button>)}
	</li>
}

const Home = () => {
	const [tasks, setTasks] = useState([]);
	const [newTask, setNewTask] = useState("");

	const addTask = (e) => {
		if (e.key === "Enter" && newTask.trim() !== "") {
			setTasks([...tasks, { id: Date.now(), text: newTask.trim() }]);
			setNewTask("");
		}
	};

	const deleteTask = (id) => {
		setTasks(tasks.filter(task => task.id !== id));
	};

	const itemsLeft = tasks.length;
	const itemsText = itemsLeft === 1 ? "Tarea restante" : "Tareas restantes";

	return (
		<div className="container mt-5">
			<div className="row justify-content-center">
				<div className="col-md-6">
					<div className="card shadow">
						<div className="card-header bg-secondary text-white text-center">
							<h4>Todo List</h4>
						</div>
						<div className="card-body">
							<input
								type="text"
								className="form-control mb-3"
								placeholder="Añadir tareas..."
								value={newTask}
								onChange={(e) => setNewTask(e.target.value)}
								onKeyPress={addTask}
							/>
							{tasks.length === 0 ? (
								<div className="text-center text-muted">
									<p><strong>No hay tareas, añadir tareas</strong></p>
								</div>
							) : (
								<ul className="list-group">
									{tasks.map(task => (
										<TaskItem key={task.id} text={task.text} id={task.id} onDelete={deleteTask} />
									))}
								</ul>
							)}
						</div>
						<div className="card-footer text-muted text-center">
							{itemsLeft} {itemsText}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Home;