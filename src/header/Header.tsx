import "./Header.css"
import {Sun, Moon} from "lucide-react";
import {useEffect, useState} from "react";

type Theme = "light" | "dark"

export default function Header() {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem("theme")
        return savedTheme === "light" ? "light" : "dark"
    })

    useEffect(() => {
        localStorage.setItem("theme", theme)
        document.documentElement.dataset.theme = theme
    }, [theme])

    const toggleTheme = () => {
        setTheme(i => i === "light" ? "dark" : "light")
    }

    return (
        <section className="header">
            <span>I</span>
            <div>
                <a href="#me">我</a>
                <a href="#stack">技术栈</a>
                <a href="#tools">工具</a>
                <a href="#projects">项目</a>
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === "light" ? "Change to Dark Theme" : "Change to Light Theme"}
                >
                    {theme === "light" ? <Moon /> : <Sun />}</button>
            </div>
        </section>
    )
}
