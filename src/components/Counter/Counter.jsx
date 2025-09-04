import { useCounter } from "../../hooks/useCounter";

export const Counter = () => {
    const { count, add, subtract, reset}  = useCounter(0);

    return (
        <>

        <h3>Cuenta: {count}</h3>

        <div>
            <button onClick={add}>Sumar</button>
        </div>

        <div>
            <button onClick={subtract}>Restar</button>
        </div>

        <div>
            <button onClick={reset}>Resetear</button>
        </div>

        </>
    );
};