import "./AboutMe.css"
import { HeadImage } from "../../../tools/Image.tsx";

export default function AboutMe() {
    return (
        <section className={"me"}>
            <div className={"title-container"}>
                <HeadImage />
                <p className={"title"}><span>I</span>rina</p>
                <p className={"paragraph"}>"追寻世间一切美好之物"</p>
                <br/>
                <p className={"paragraph"}>QQ: 2126383941</p>
                <p className={"paragraph"}>Github: BaiJiuSama</p>
            </div>
        </section>
    )
}
