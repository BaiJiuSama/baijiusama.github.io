export interface IconItem {
    path: string
    source: string
    name: string
}

interface IconGridProps {
    items: readonly IconItem[]
}

/** 统一渲染技术栈和工具图标，避免两处列表逻辑继续分叉。 */
export default function IconGrid({items}: IconGridProps) {
    return (
        <div className="card-container">
            {items.map((item) => (
                <div className="card-icon" key={item.path}>
                    <img src={item.source} alt={item.name} />
                    <p className="paragraph">{item.name}</p>
                </div>
            ))}
        </div>
    )
}
