import "./styleBtn.css";

function Btn({ no, isOpen, onClick }) {
    return (
        <div id="outer">
            <button
                id="section"
                type="button"
                onClick={onClick}
                aria-expanded={isOpen}
                aria-controls="selection-content"
            >
                section {no}
            </button>
        </div>
    );
}

export default Btn;