import IconGrid, {type IconItem} from "../../../tools/IconGrid.tsx"
import {getAssetName} from "../../../tools/assetName.ts"

const iconModules = import.meta.glob("../../../icons/tool/*.svg", {
    eager: true,
    query: "?url",
    import: "default",
}) as Record<string, string>

const icons: IconItem[] = Object.entries(iconModules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, source]) => ({path, source, name: getAssetName(path)}))

export default function CardTool() {

    return (
        <section id={"tools"} className={"card"}>
            <div className={"generic"}>Section - Tool</div>

            <p className={"title text-decoration"}>项目工具</p>
            <IconGrid items={icons}/>
        </section>
    )
}
