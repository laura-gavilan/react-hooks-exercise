import { useToggle } from "./useToggle";

export const usePasswordVisibility = () => {
    const [visible, toggleVisible] = useToggle(false);


    return { visible, toggleVisible,
        inputType: visible ? "text" : "password",
        buttonLabel: visible ? "Hide" : "Show",
    };
};