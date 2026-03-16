import { useEffect } from "react";
import HeroSection from "./components/Hersection"
import Navbar from "./components/Navbar"
import WhatsAppFloat from "./components/WhatsAppFloat"
import HomePage from "./pages/HomePage"
import { useTranslation } from 'react-i18next';
import AnimatedCursor from "./components/ui/AnimatedCursor";
import InstagramFloat from "./components/InstagramFloat";


function App() {

  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = i18n.language || 'en';
    const dir = lang.startsWith('ar') ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [i18n.language]);


  return (
    <div>
       {/* <button onClick={() => changeLanguage('en')}>English    </button>
      <button onClick={() => changeLanguage('ar')}> .           Arabic            </button> */}
       <AnimatedCursor size={30} color="#126736" hideNative
       /> 
     <HomePage/>
     <WhatsAppFloat />
     <InstagramFloat bottom={88} right={24} />
    </div>
  )
}

export default App
