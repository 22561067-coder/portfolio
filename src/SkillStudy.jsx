import { useEffect, useRef } from "react";
import { skillDetails } from "./skillDetails";

export default function SkillStudy({ name, onClose }) {
  const ref = useRef(null);
  const detail = skillDetails[name];
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      requestAnimationFrame(() => {
        if (!dialog.isConnected && trigger?.isConnected) trigger.focus({ preventScroll: true });
      });
    };
  }, []);
  return <dialog className="project-study skill-study" ref={ref} onClose={onClose} aria-labelledby="skill-study-title" onClick={event => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
  }}>
    <div className="study-bar"><span>SKILL / EXPERIENCE</span><button type="button" onClick={onClose} autoFocus aria-label="스킬 설명 닫기">CLOSE ×</button></div>
    <div className="study-content">
      <header className="study-heading"><span className="study-kicker">APPLIED SKILLS</span><h2 id="skill-study-title">{name}</h2></header>
      <section className="study-section"><h3>핵심 역량</h3><p>{detail.description}</p></section>
      <div className="study-end"><button type="button" className="study-back" onClick={onClose}>스킬 목록으로 돌아가기</button></div>
    </div>
  </dialog>;
}
