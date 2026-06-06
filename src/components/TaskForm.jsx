import { useEffect, useState } from "react";

function TaskForm({ student, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        priority: "",
        status: "",
        completed: ""
    });

    useEffect(() => {
        if (student) {
            setFormData(student);
        } else {
            setFormData({
                id: "",
                name: "",
                priority: "",
                status: "",
                completed: ""
            });
        }
    }, [student]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <>
            <div className="modal fade show d-block">
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">
                                {student
                                    ? "Edit Task"
                                    : "Add Task"}
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onCancel}
                            ></button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="id"
                                        value={formData.id}
                                        onChange={handleChange}
                                        disabled={student}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Task
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        placeholder="Type your task here ..."
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Priority
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="priority"
                                        value={formData.priority}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    <i className="bi bi-save me-2"></i>
                                    Add
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>

            <div className="modal-backdrop fade show"></div>
        </>
    );
}

export default TaskForm;