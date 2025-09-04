import { useDevice } from './../../hooks/useDevice';


export const DeviceWidth = () => {
    const {isMobile, isTablet, isDesktop} = useDevice();

    return(
        <div>
            {isMobile && <p className='mobile'>Tamaño Mobile</p>}

            {isTablet&& <p className='tablet'>Tamañao Tablet</p>}

            {isDesktop && <p className='desktop'>Tamaño Desktop</p>}
        </div>
    );
};