import { useDevice } from './../../hooks/useDevice';

export const LayoutSwitcher = ({ children }) => {  //Cambia lista por grid según dispositivo.
    const { isMobile, isTablet, isDesktop } = useDevice();

    let layout = "";

    if (isMobile) {
        layout = "layout-mobile"
    };

    if (isTablet) {
        layout = "layout-tablet"
    };

    if (isDesktop) {
        layout = "layout-desktop"
    };

    return (
        <div className={layout}>
            {children}
        </div>
    );
};