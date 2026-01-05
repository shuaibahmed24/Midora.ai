import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Attaches non-invasive click handlers to the existing ChatSideBar DOM.
// Does NOT modify ChatSideBar.jsx file. Safe to mount globally.
export default function ChatNavListener() {
  const navigate = useNavigate();

  useEffect(() => {
    // find element by exact text content under the sidebar area
    const findInSidebar = (selector, text) => {
      const els = Array.from(document.querySelectorAll(selector));
      return els.find((el) => el.textContent && el.textContent.trim() === text);
    };

    const recentsHeader = findInSidebar("p", "Recents");
    const handlers = [];

    if (recentsHeader) {
      const onHeader = (e) => {
        e.preventDefault();
        navigate("/chat-history");
      };
      recentsHeader.style.cursor = "pointer";
      recentsHeader.addEventListener("click", onHeader);
      handlers.push({ el: recentsHeader, h: onHeader });

      const recentsList = recentsHeader.nextElementSibling;
      if (recentsList) {
        Array.from(recentsList.children).forEach((item) => {
          const onItem = (e) => {
            e.preventDefault();
            navigate("/chat-history");
          };
          item.style.cursor = "pointer";
          item.addEventListener("click", onItem);
          handlers.push({ el: item, h: onItem });
        });
      }
    }

    return () => {
      handlers.forEach(({ el, h }) => el.removeEventListener("click", h));
    };
  }, [navigate]);

  return null;
}
