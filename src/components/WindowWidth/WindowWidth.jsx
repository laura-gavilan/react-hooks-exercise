import { useWindowWidth } from "../../hooks/useWindowWidth";

export const WindowWidth = () => {
    const width = useWindowWidth();

    return width;
};