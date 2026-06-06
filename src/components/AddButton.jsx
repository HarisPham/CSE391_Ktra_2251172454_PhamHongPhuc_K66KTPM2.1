function AddButton({ onAdd }) {
    return (
        <button
            className="btn btn-primary mb-3"
            onClick={onAdd}
        >
            <i className="bi bi-plus me-2"></i>
            Add Task
        </button>
    );
}

export default AddButton;