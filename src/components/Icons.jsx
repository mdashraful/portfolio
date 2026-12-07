const P = (props) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" {...props} />
);
export const ArrowRight = () => <P><path d="M5 12h14M13 6l6 6-6 6" /></P>;
export const Download = () => <P><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></P>;
export const External = () => <P><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></P>;
export const Close = () => <P><path d="M6 6l12 12M18 6 6 18" /></P>;
export const Pin = () => <P><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></P>;
export const Mail = () => <P><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></P>;
export const Copy = () => <P><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></P>;
export const Sun = () => (
  <svg className="icon icon-sun" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
export const Moon = () => (
  <svg className="icon icon-moon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const EXPERTISE_ICONS = {
  code: <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />,
  db: <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3z" />,
  team: <><circle cx="9" cy="8" r="3.2" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16.5 5.5a3 3 0 0 1 0 5.6M18 13.6a5.5 5.5 0 0 1 3.5 5.1" /></>,
  support: <><path d="M3 13h4l2.5 4h5L17 13h4" /><path d="M5 6h14l2 7v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4z" /></>,
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.3-.7L3 21l1.8-4.6a8.3 8.3 0 0 1-1.3-4.4 8.4 8.4 0 0 1 8.8-8.4 8.4 8.4 0 0 1 8.7 7.9z" />,
};
export const ExpertiseIcon = ({ name }) => (
  <svg viewBox="0 0 24 24">{EXPERTISE_ICONS[name]}</svg>
);
