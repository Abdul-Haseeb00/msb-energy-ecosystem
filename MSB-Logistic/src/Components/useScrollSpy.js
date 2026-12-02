import { useState, useEffect } from "react";

export const useScrollSpy = (sectionIds, offset = 100) => {
  const [activeId, setActiveId] = useState(sectionIds[0] || "");

  useEffect(() => {
    const observers = [];
    
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: `-${offset}px 0px -${window.innerHeight - offset - 200}px 0px`,
      threshold: 0.1,
    });

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
        observers.push(element);
      }
    });

    return () => observer.disconnect();
  }, [sectionIds, offset]);

  return activeId;
};