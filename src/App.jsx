import './App.css'
import { Counter } from './components/Counter/Counter';
import { LoginForm } from './components/LoginForm/LoginForm';
import { PokemonViewer } from './components/PokemonViewer.jsx/PokemonViewer';
import { WindowWidth } from './components/WindowWidth/WindowWidth';
import { useWindowWidth } from './hooks/useWindowWidth';
import { useDevice } from './hooks/useDevice';
import { LayoutSwitcher } from './components/LayoutSwitcher.jsx/LayoutSwitcher';


export const App = () => {
  const { isMobile, isTablet, isDesktop } = useDevice();

  let windowClass = "";
  if (isMobile) {
    windowClass = "mobile"
  };

  if (isTablet) {
    windowClass = "tablet"
  };

  if (isDesktop) {
    windowClass = "desktop"
  };

  return (
    <div className={windowClass}>
      <h1>Hooks and Custom Hooks exercise</h1>

      <h2>Formulario</h2>
      <LoginForm />

      <h2>Contador</h2>
      <Counter />

      <div>
        <h2>Window Width</h2>
        <p>Ancho: <WindowWidth />px</p>
        <p>Modo: {isMobile ? "Mobile" : isTablet ? "Tablet" : "Desktop"}</p>

      </div>

      <h2>Pokemon</h2>
      <PokemonViewer />

      <h2>Layout</h2>
      <LayoutSwitcher>
        <div>Card 1</div>
        <div>Card 2</div>
        <div>Card 3</div>
        <div>Card 4</div>
        <div>Card 5</div>
        <div>Card 6</div>
      </LayoutSwitcher>
    </div>
  )
};

