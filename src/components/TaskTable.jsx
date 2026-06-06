import TaskRow from "./TaskRow";

function TaskTable({
    students,
    onEdit,
    onDelete
}) {
    return (
        <table className="table table-bordered table-striped">
            <tbody>
                {students.length === 0 ? (
                    <tr>
                        <td
                            colSpan="4"
                            className="text-center"
                        >
                            Chưa có dữ liệu
                        </td>
                    </tr>
                ) : (
                    students.map((student, index) => (
                        <TaskRow
                            key={student.id}
                            student={student}
                            index={index}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))
                )}
            </tbody>
        </table>
    );
}

export default TaskTable;