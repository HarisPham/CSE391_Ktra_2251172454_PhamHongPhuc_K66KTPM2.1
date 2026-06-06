function TaskRow({
                        student,
                        index,
                        onEdit,
                        onDelete
                    }) {
    return (
        <>
            <tr>
                <th>Task</th>
                <th>Priority</th>
                <th></th>
                <th></th>
                <th></th>
            </tr>
            <tr>
                <td>{student.name}</td>
                <td>{student.priority}</td>
                <td>{student.status}</td>
                <td>{student.completed}</td>
                <td>
                    <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => onEdit(student)}
                    >
                        <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(student.id)}
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        </>
    );
}

export default TaskRow;