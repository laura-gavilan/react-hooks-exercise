import { useState } from "react";

export const useCounter = (initialValue = 0) => {
    const [count, setCount] = useState(initialValue);

    const add = () => {
        setCount((prev) => prev + 1);
    };

    const subtract = () => {
        setCount((prev) => prev - 1);
    };

    const reset = () => {
        setCount(initialValue);
    };

    return { count, add, subtract, reset };
};