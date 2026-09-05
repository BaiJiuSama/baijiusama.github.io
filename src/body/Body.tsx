import "./Body.css"
import "../tools/Card.css"
import "../tools/Flex.css"

import AboutMe from "./components/me/AboutMe"

import CardMe from "./components/card/CardMe"
import CardStack from "./components/card/CardStack"
import CardTool from "./components/card/CardTool"
import CardProject from "./components/card/CardProject"

/**
 * 页面主体使用双栏布局：左栏保持静止，右栏承载可独立滚动的页面内容。
 */
export default function Body() {
    return (
        <section className={"body"}>
            <aside className={"body-sidebar"}>
                <AboutMe />
            </aside>
            <section className={"body-main"}>
                <main className={"body-content"}>
                    <CardMe />
                    <CardStack />
                    <CardTool />
                    <CardProject />
                </main>
            </section>
        </section>
    )
}
