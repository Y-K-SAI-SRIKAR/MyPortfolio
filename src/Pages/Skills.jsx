import { useEffect, useState } from "react";
import "./Skills.css";
import Silk from "../components/Silk";
import FoldText from "../components/FoldText";
import FolderFloat from "../components/FolderFloat";
import AnimatedContent from "../components/AnimatedContent";

const FOLDERS = [
    { label: "Languages", items: ["Python", "Java", "C", "SQL"] },
    { label: "ML & DL", items: ["Scikit-Learn", "PyTorch", "Numpy", "Pandas", "MatPlotLib"] },
    { label: "MLOps", items: ["MLFlow", "DVC", "Evidently AI", "Docker"] },
    { label: "AI", items: ["NLP","Google ADK", "Tool-Calling"] },
    { label: "Backend", items: ["SpringBoot", "FastAPI", "AsyncIO", "Pydantic"] },
    { label: "Cloud", items: ["AWS", "Git", "GitHub"] }
];

function Skills() {
    const [openIdx, setOpenIdx] = useState(null); 

    return (
        <section className="Skills">
            <div className="Skills-Background">
                <Silk
                    speed={8.5}
                    scale={1}
                    color="#1c1c1e"
                    noiseIntensity={1.2}
                    rotation={0.45}
                />
            </div>

            <section className="Skills-Content">
                <div className="Skills-Content-Title">
                    <FoldText
                        text="My Capabilities"
                        splitBy="char"
                        hinge="top"
                        trigger="scroll"
                        duration={0.75}
                        stagger={0.045}
                        ease="power3.out"
                        perspective={700}
                        creaseShading={0.55}
                        fontSize={75}
                        fontWeight={650}
                        color="#e6ebeb"
                    />
                </div>

                <div className="Skills-Content-Body">
                    <AnimatedContent
                        distance={50}
                        direction="horizontal"
                        reverse={false}
                        duration={2}
                        ease="power3.out"
                        initialOpacity={0}
                        animateOpacity
                        scale={1}
                        threshold={0.1}
                        delay={0.5}
                    >
                        <div className="Skills-Cards-Container">
                            {FOLDERS.map((folder, i) => (
                                <div
                                    key={folder.label}
                                    className="Skills-Folder-Cell"
                                    data-open={openIdx === i ? "" : undefined}
                                >
                                    <FolderFloat
                                        items={folder.items}
                                        label={folder.label}
                                        sublabel={`${folder.items.length} Iters`}
                                        trigger="click"
                                        closeOnSelect
                                        physics
                                        drift={0.5}
                                        onOpenChange={(isOpen) =>
                                            setOpenIdx((prev) => (isOpen ? i : prev === i ? null : prev))
                                        }
                                        onSelect={(value, index) => console.log(value, index)}
                                        folderColor="#303034"
                                        frontColor="#414145"
                                        paperColor="#94a3b8"
                                        itemColor="#f5f5f5"
                                        itemTextColor="#18181b"
                                        labelColor="#f5f5f5"
                                        width={200}
                                        height={148}
                                        radius={14}
                                        spread={180}
                                        lift={26}
                                        tilt={8}
                                        flapAngle={34}
                                        restAngle={16}
                                        openDuration={520}
                                        stagger={45}
                                        bounce={0.3}
                                    />
                                </div>
                            ))}
                        </div>
                    </AnimatedContent>
                </div>
            </section>
        </section>
    );
}

export default Skills;