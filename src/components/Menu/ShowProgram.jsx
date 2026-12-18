import { newYearMenu } from "./menu-data";
import "./show-program.css";

export default function ShowProgram() {
    const { showProgram } = newYearMenu;

    return (
        <section className="show">
            <div className="show__inner">
                <p className="show__eyebrow">Общее для обоих тарифов</p>
                <h2 className="show__title">{showProgram.title}</h2>
                {showProgram.description && (
                    <p className="show__desc">{showProgram.description}</p>
                )}
                <div className="show__grid">
                    {showProgram.items.map((item) => (
                        <div className="show__item" key={item}>
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}