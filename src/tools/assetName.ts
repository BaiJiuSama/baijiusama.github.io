/** 从 Vite 资源路径中提取可读的文件名。 */
export function getAssetName(path: string): string {
    return path.split(/[\\/]/).pop()?.replace(/\.svg$/i, "") ?? "未命名资源"
}
