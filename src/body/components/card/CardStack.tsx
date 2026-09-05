import IconGrid, {type IconItem} from "../../../tools/IconGrid.tsx"
import {getAssetName} from "../../../tools/assetName.ts"

const iconModules = import.meta.glob("../../../icons/code/*.svg", {
    eager: true,
    query: "?url",
    import: "default",
}) as Record<string, string>

const icons: IconItem[] = Object.entries(iconModules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, source]) => ({path, source, name: getAssetName(path)}))

export default function CardStack() {

    return (
        <section id={"stack"} className={"card"}>
            <div className={"generic"}>Section - Stack</div>

            <p className={"title text-decoration"}>技术栈</p>
            <IconGrid items={icons}/>
        </section>
    )
}
