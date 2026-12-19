import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROFILE } from "../data/content.js";

const symbols = {
  play: <path d="M6 4 19 12 6 20Z" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="2.4" />,
  star: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 0C13.4 9.5 14.5 10.6 24 12 14.5 13.4 13.4 14.5 12 24 10.6 14.5 9.5 13.4 0 12 9.5 10.6 10.6 9.5 12 0Z"
    />
  ),
  brand: (
    <>
      <circle cx="12" cy="12" r="7.6" strokeWidth=".85" />
      <path d="M5 11C-8 22 13 14 20 9Q26 4 18 7" strokeWidth="1" />
      <path
        fill="currentColor"
        stroke="none"
        d="M16 0Q16 6 22 6Q16 6 16 12Q16 6 10 6Q16 6 16 0M6 15Q6 19 10 19Q6 19 6 23Q6 19 2 19Q6 19 6 15"
      />
    </>
  ),
  moon: <path d="M20.8 14.3A9.2 9.2 0 0 1 9.7 3.2a9.1 9.1 0 1 0 11.1 11.1Z" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m16 16 5.5 5.5" />
    </>
  ),
  menu: <path d="M2 8h20M7 16h15" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  chat: (
    <>
      <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="m5.5 8 2.2 5 2.2-5m3 5V8h2.7c2.5 0 2.5 3 0 3h-2.7m2.4 0 2 2" />
    </>
  ),
  x: (
    <path
      fill="currentColor"
      stroke="none"
      d="M18.9 2H22l-7.5 8.6L23 22h-6.7L11 15l-6.1 7H1.7l7.8-8.9L1.3 2h6.9l4.9 6.5L18.9 2Zm-1.2 18H19L7 3.9H5.4L17.7 20Z"
    />
  ),
  discord: (
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M5 5q2-1 4-1.4l.7 1.4q2.3-.3 4.6 0l.7-1.4Q18 4.2 20 5.5q3.6 5.6 3 12-2 1.7-6 2.8l-1.4-2.2 2.1-1.1-.5-.4q-5.2 2.4-10.4 0l-.5.4 2.1 1.1L7 20.3q-4-1.1-6-2.8Q.3 11 4 5.5ZM8 15a1.9 2.4 0 1 0 0-4.8A1.9 2.4 0 1 0 8 15Zm8 0a1.9 2.4 0 1 0 0-4.8A1.9 2.4 0 1 0 16 15Z"
    />
  ),
  shuffle: <path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-3-3 3 3-3 3" />,
};
export function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {symbols[name]}
    </svg>
  );
}
export function Heading({ en, ja }) {
  return (
    <h2 className="heading">
      {en}
      <span>
        <Icon name="star" size={13} />
        {ja}
      </span>
    </h2>
  );
}

export function Socials({ full = false }) {
  const [msg, setMsg] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.discord);
      setMsg("Discord IDをコピーしました");
    } catch {
      setMsg("Discord ID　" + PROFILE.discord);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(""), 4500);
  }
  return (
    <div className={full ? "socials full" : "socials"}>
      <a className="primary" href={PROFILE.vrcUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="chat" size={23} />
        VRChatでつながる
        <Icon name="external" size={16} />
      </a>
      <a
        className="round"
        href={"https://x.com/" + PROFILE.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={"X @" + PROFILE.twitter}
        title={"@" + PROFILE.twitter}
      >
        <Icon name="x" size={19} />
        {full && "@" + PROFILE.twitter}
      </a>
      <button
        className="round"
        onClick={copy}
        aria-label={"Discord IDをコピー " + PROFILE.discord}
        title="Discord IDをコピー"
      >
        <Icon name="discord" size={23} />
        {full && PROFILE.discord}
      </button>
      <span role="status" className="notice">
        {msg}
      </span>
    </div>
  );
}

export function Modal({ label, onClose, children, className = "", onKeyDown }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className={className}
      aria-label={label}
      ref={ref}
      onCancel={(event) => {
        // Esc in the lightbox should leave the underlying photo library open.
        event.stopPropagation();
        event.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal-inner">
        <button className="close" aria-label="閉じる" onClick={onClose}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
