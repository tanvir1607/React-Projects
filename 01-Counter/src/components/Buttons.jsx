import "./Buttons.css";


const Buttons = ({increase, decrease, reset}) => {
    return (
        <div className="btns">
            <button className="btn dec" onClick={decrease}>-</button>
            <button className="btn res" onClick={reset}>0</button>
            <button className="btn inc" onClick={increase}>+</button>
        </div>
    )

}

export default Buttons;