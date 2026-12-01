const TaskList = ({ tasks, onEdit, onDelete }) => {

    return (
        <div className="space-y-4">

            {tasks.length === 0 && (
                <p className="text-gray-500">
                    No tasks found.
                </p>
            )}

            {tasks.map((task) => (

                <div
                    key={task.id}
                    className="bg-white border rounded-lg p-5 shadow-sm"
                >

                    <h3 className="text-xl font-bold">
                        {task.title}
                    </h3>

                    <p className="text-gray-600 mt-2">
                        {task.description}
                    </p>

                    <div className="flex gap-5 mt-3 text-sm">

                        <span>
                            Priority: {task.priority}
                        </span>

                        <span>
                            Status: {task.status}
                        </span>

                    </div>

                    <div className="flex gap-3 mt-4">

                        {/* EDIT BUTTON */}
                        <button
                            type="button"
                            onClick={() => onEdit(task)}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Edit
                        </button>

                        {/* DELETE BUTTON */}
                        <button
                            type="button"
                            onClick={() => onDelete(task.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                        >
                            Delete
                        </button>

                    </div>

                </div>

            ))}

        </div>
    );
};

export default TaskList;