import React, { useState } from "react";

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
	const itemsText = itemsLeft === 1 ? "item left" : "items left";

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
								placeholder="Add a new task..."
								value={newTask}
								onChange={(e) => setNewTask(e.target.value)}
								onKeyPress={addTask}
							/>
							{tasks.length === 0 ? (
								<div className="text-center text-muted">
									<p><strong>Add job</strong></p>
								</div>
							) : (
								<ul className="list-group">
									{tasks.map(task => (
										<li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
											{task.text}
											<button
												className="btn btn-danger btn-sm"
												onClick={() => deleteTask(task.id)}
											>
												<i class="fa-solid fa-trash-can"></i>
											</button>
										</li>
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