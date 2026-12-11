import "./styleSC.css";

function SelectionCard({ isOpen }) {
    return (
        <div id="outer">
            <div id="selection-content" hidden={!isOpen}>
                <div id="paragraph">
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo, ipsum quidem maxime molestiae. Iure, nam!
                </p>
                </div>
            </div>
        </div>
    );
}

export default SelectionCard;