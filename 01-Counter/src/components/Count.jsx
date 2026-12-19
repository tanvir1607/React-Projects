import { useState } from "react";
import Buttons from "./Buttons"
import "./Count.css";

const Count = () => {
    const [cnt, setCnt] = useState(0);
    return (
        <div className="counter-card">
            <h1 className="counter-title">Counter</h1>
            <div className={`counter-value ${cnt > 0 ? "pos" : cnt < 0 ? "neg" : "zero"}`}>{cnt}</div>
            <Buttons 
                increase = {() => setCnt(prev => prev + 1)}
                decrease = {() => setCnt(prev => prev - 1)}
                reset = {() => setCnt(0)}
            />
        </div>
    )
}

export default Count;