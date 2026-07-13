import styles from './BackgroundIllustration.module.css';

export function BackgroundIllustration(): React.JSX.Element {
  return (
    <svg aria-hidden="true" className={styles.illustration} focusable="false" viewBox="0 0 680 620">
      <circle className={styles.muted} cx="338" cy="308" r="242" strokeWidth="1" />
      <circle className={styles.line} cx="338" cy="308" r="181" strokeWidth="1" />
      <path
        className={styles.connector}
        d="M129 185 244 261m179-121-46 111m123 151-126-49M179 472l80-111"
      />

      <g className={styles.windowPrimary}>
        <rect
          className={styles.frame}
          height="218"
          rx="18"
          width="334"
          x="173"
          y="191"
          strokeWidth="1.5"
        />
        <path className={styles.line} d="M173 238h334" strokeWidth="1.5" />
        <circle className={styles.accent} cx="198" cy="215" r="5" />
        <circle className={styles.muted} cx="217" cy="215" r="5" />
        <circle className={styles.muted} cx="236" cy="215" r="5" />
        <rect className={styles.muted} height="123" rx="8" width="78" x="194" y="258" />
        <rect className={styles.muted} height="25" rx="5" width="190" x="292" y="258" />
        <rect className={styles.muted} height="69" rx="8" width="89" x="292" y="302" />
        <rect className={styles.muted} height="69" rx="8" width="89" x="393" y="302" />
        <path
          className={styles.accentLine}
          d="m213 292 12-10 12 10m-24 19 12 10 12-10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
      </g>

      <g className={styles.windowSecondary}>
        <rect
          className={styles.frame}
          height="105"
          rx="14"
          width="190"
          x="365"
          y="85"
          strokeWidth="1.5"
        />
        <path
          className={styles.line}
          d="M389 116h80m-80 21h141m-141 21h108"
          strokeLinecap="round"
          strokeWidth="6"
        />
        <circle className={styles.accent} cx="527" cy="116" r="8" />
      </g>

      <g>
        <rect
          className={styles.frame}
          height="92"
          rx="14"
          width="165"
          x="93"
          y="414"
          strokeWidth="1.5"
        />
        <circle className={styles.accent} cx="123" cy="444" r="9" />
        <path
          className={styles.line}
          d="M147 441h82m-106 27h106"
          strokeLinecap="round"
          strokeWidth="6"
        />
      </g>

      <g>
        <circle className={styles.frame} cx="126" cy="173" r="32" strokeWidth="1.5" />
        <path
          className={styles.accentLine}
          d="m113 173 9 9 18-20"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
      </g>
      <g>
        <circle className={styles.frame} cx="551" cy="406" r="32" strokeWidth="1.5" />
        <path
          className={styles.accentLine}
          d="M539 406h24m-12-12v24"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
