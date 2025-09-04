import { useState } from "react";
import { usePasswordVisibility } from "../../hooks/usePasswordVisibility";


const INITIAL_STATE = {
    email: "",
    nombre: "",
    password: "",
};

export const LoginForm = () => {
    const [loginData, setLoginData] = useState(INITIAL_STATE);
    const { inputType, toggleVisible, buttonLabel } = usePasswordVisibility();

    const onInputChange = (event) => {
        const { name, value } = event.target;

        setLoginData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const onSubmit = () => {
        console.log("Datos login", loginData);
    };

    return (
        <div>
            <p>Nombre</p>
            <input type="text" name="nombre" onChange={onInputChange} />

            <p>Email</p>
            <input type="email" name="email" onChange={onInputChange} />

            <p>Password</p>
            <input
                type={inputType}
                name="password"
                value={loginData.password}
                onChange={onInputChange} />

            <div>
                <button onClick={toggleVisible}>
                    {buttonLabel}
                </button>
            </div>
        </div>
    );
};