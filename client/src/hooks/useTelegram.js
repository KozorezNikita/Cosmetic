import { useEffect } from "react";

function useTelegram() {
  useEffect(() => {
    const tg = window.Telegram.WebApp;
    tg.expand(); // розкриває вікно на весь екран
    console.log("User:", tg.initDataUnsafe.user);
  }, []);
}

export default useTelegram;