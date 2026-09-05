import {projectConfigs} from "../../../data/projects.ts"

export default function CardProject() {
    return (
        <section id={"projects"} className="card">
            <div className={"generic"}>Section - Project</div>

            <p className={"title text-decoration"}>个人项目</p>

            <div className={"card-container"}>
                {projectConfigs.map((project) => (
                    <a
                        href={project.url}
                        className={"project-item"}
                        key={project.id}
                        target={"_blank"}
                        rel={"noreferrer"}
                        aria-label={`打开 ${project.id} GitHub 仓库`}
                    >
                        <div className={"section-divider-line"}>
                            <p className={"title text-left-line"}>{project.id}</p>
                        </div>
                        <p className={"paragraph"}>{project.description}</p>
                    </a>
                ))}
            </div>
        </section>
    )
}
