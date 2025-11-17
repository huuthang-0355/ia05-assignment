import { useNavigate } from "react-router-dom";

const BackButton = ({ label = "Quay lại" }) => {
    const navigate = useNavigate();
    return (
        <button
            onClick={() => navigate(-1)}
            className="mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition flex items-center gap-2"
        >
            <span>&larr;</span> {label}
        </button>
    );
};

export default BackButton;
