import {useState} from "react";
// Logo Import
import LogoDark from "./assets/images/logo-dark-theme.svg";
import LogoLight from "./assets/images/logo-light-theme.svg";
// Icon-Mode Import
import Sun from "./assets/images/icon-sun.svg";
import Moon from "./assets/images/icon-moon.svg";
// Background Import
import BackgroundDark from "./assets/images/bg-dark-theme.png";
import BackgroundLight from "./assets/images/bg-light-theme.png";
// import Container
import TitleContainer from "./TitleContainer ";
import Textarea from "./Textarea";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const ToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div
      style={{
        backgroundImage: `url(${isDarkMode ? BackgroundDark : BackgroundLight})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        width: "100vw",
      }}
      className="text-gray-900 dark:text-white "
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-8">
          <img src={isDarkMode ? LogoDark : LogoLight} alt="Logo" />
          <div
            onClick={ToggleDarkMode}
            className={`${
              isDarkMode ? "bg-neutral-700-light" : "bg-neutral-100"
            } p-2 rounded cursor-pointer`}
          >
            <img src={isDarkMode ? Sun : Moon} alt="mode" />
          </div>
        </div>
        <div className="w-full flex flex-col gap-8">
          <TitleContainer mode={isDarkMode} />
          <Textarea mode={isDarkMode} />
        </div>
      </div>
    </div>
  );
}
