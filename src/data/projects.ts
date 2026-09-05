export interface ProjectConfig {
    url: string
    id: string
    description: string
}

/** 项目展示数据与卡片渲染分离，新增项目时无需修改组件结构。 */
export const projectConfigs: readonly ProjectConfig[] = [
    {
        url: "https://github.com/BaiJiuSama/Perk",
        id: "Perk",
        description: "对于 Minecraft 个人属性趣味性玩法的扩展",
    },
    {
        url: "https://github.com/BaiJiuSama/IrinaExtend",
        id: "IrinaExtend",
        description: "对于一些基础的 Minecraft Spigot 操作进行更方便的扩展",
    },
    {
        url: "https://github.com/BaiJiuSama/FileConsole",
        id: "FileConsole",
        description: "学习用项目, 使用 Ktor 语言进行编写的鉴权云端文件下载服务端",
    },
]
