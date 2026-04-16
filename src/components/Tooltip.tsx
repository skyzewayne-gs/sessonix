import { useState, useRef, useEffect } from "react";

const SHOW_DELAY_MS = 200;
const HIDE_DELAY_MS = 150;

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  visible: boolean;
  onClick?: () => void;
  clickText?: string;
}

export default function Tooltip({
  children,
  content,
  visible,
  onClick,
  clickText = "Install?",
}: TooltipProps) {
  const [show, setShow] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (!visible) return;
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setShow(true);
    }, SHOW_DELAY_MS);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setShow(false);
    }, HIDE_DELAY_MS);
  };

  return (
    <div
      className="tooltip-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {show && visible && (
        <div className="tooltip-popup">
          <div className="tooltip-content">{content}</div>
          {onClick && (
            <button className="tooltip-action" onClick={onClick}>
              {clickText}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
