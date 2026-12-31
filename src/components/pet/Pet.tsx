import { memo } from 'react';
import styles from './Companion.module.css';

export const pets = { cat: 'Miso', dog: 'Biscuit', rabbit: 'Clover' };
export type Species = keyof typeof pets;

export default memo(function Pet({
  kind,
  happy = false,
  sleeping = false,
}: {
  kind: Species;
  happy?: boolean;
  sleeping?: boolean;
}) {
  const cat = kind === 'cat';
  const dog = kind === 'dog';
  const fur = cat ? '#ffb651' : dog ? '#efb378' : '#fff6ea';
  return (
    <svg
      className={styles.pet}
      viewBox="0 0 100 100"
      aria-hidden="true"
      fill={fur}
      stroke="#37241f"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="50"
        cy="94"
        rx="39"
        ry="4"
        stroke="none"
        fill="currentColor"
        opacity=".15"
      />
      <g className={styles.tail}>
        {cat ? (
          <>
            <path d="M66 85Q94 90 91 62" strokeWidth="14" fill="none" />
            <path
              d="M66 85Q94 90 91 62"
              strokeWidth="8"
              stroke={fur}
              fill="none"
            />
            <path d="M90 74l4 1" stroke="#bd621e" />
          </>
        ) : dog ? (
          <>
            <path d="M71 84Q98 83 91 57" strokeWidth="15" fill="none" />
            <path
              d="M71 84Q98 83 91 57"
              strokeWidth="9"
              stroke={fur}
              fill="none"
            />
            <path d="M92 63L91 57" strokeWidth="9" stroke="#fff6ea" />
          </>
        ) : (
          <circle cx="80" cy="79" r="10" fill="#fff6ea" />
        )}
      </g>
      <rect x="22" y="56" width="56" height="36" rx="18" />
      <ellipse cx="50" cy="80" rx="15" ry="11" fill="#fff6ea" stroke="none" />
      <path
        d="M30 72Q50 81 70 72"
        stroke={dog ? '#3f8acb' : cat ? '#d74334' : '#46a481'}
        strokeWidth="6"
      />
      <circle cx="50" cy="78" r="4" fill="#ffcf42" strokeWidth="2" />
      {[31, 69].map((x) => (
        <g key={x} className={styles.foot}>
          <rect
            x={x - 11}
            y="83"
            width="22"
            height="12"
            rx="6"
            fill="#fff6ea"
          />
          <path strokeWidth="1.8" d={`M${x - 3} 94v-3m6 3v-3`} />
        </g>
      ))}
      <g className={styles.head}>
        {kind === 'rabbit' && (
          <>
            {[-1, 1].map((i) => (
              <g key={i} transform={`rotate(${i * 15} ${50 + i * 14} 36)`}>
                <ellipse cx={50 + i * 14} cy="24" rx="10" ry="22" />
                <ellipse
                  cx={50 + i * 14}
                  cy="24"
                  rx="5"
                  ry="14"
                  fill="#ffa6aa"
                  stroke="none"
                />
              </g>
            ))}
          </>
        )}
        {cat ? (
          <>
            <path d="M13 48Q11 24 16 14Q20 11 36 25Q50 21 64 25Q80 11 84 14Q89 24 87 48C99 84 1 84 13 48Z" />
            <path
              fill="#f88372"
              stroke="none"
              d="M19 36L20 21 30 30ZM81 36L80 21 70 30Z"
            />
            <path
              stroke="#cb6528"
              strokeWidth="4"
              d="M41 27l2 6m7-7v9m9-8-2 6"
            />
          </>
        ) : (
          <ellipse cx="50" cy="49" rx="37" ry="26" />
        )}
        {dog && (
          <>
            <path
              d="M43 26Q49 42 33 55L18 55Q10 31 43 26"
              fill="#b96939"
              stroke="none"
            />
            <path
              fill="#86452b"
              d="M31 26C20 15 2 42 6 53Q15 65 23 47ZM69 26C80 15 98 42 94 53Q85 65 77 47Z"
            />
          </>
        )}
        <ellipse cx="50" cy="62" rx="21" ry="10" fill="#fff6ea" stroke="none" />
        <g className={styles.eyes} fill="#30211e" stroke="none">
          {[33, 67].map((x) => (
            <g key={x}>
              {happy || sleeping ? (
                <path
                  d={
                    sleeping
                      ? `M${x - 6} 49q6 6 12 0`
                      : `M${x - 5} 51q5 -9 10 0`
                  }
                  stroke="#30211e"
                  strokeWidth="3.6"
                  fill="none"
                />
              ) : (
                <>
                  <ellipse cx={x} cy="49" rx="5" ry="6.4" />
                  <circle cx={x - 1.4} cy="46.8" r="1.8" fill="white" />
                </>
              )}
            </g>
          ))}
        </g>
        <path stroke="#ff8875" strokeWidth="5" d="M23 57h4m46 0h4" />
        {dog && (
          <path
            d="M45 61V65a5 5 0 0 0 10 0v-4"
            fill="#ff8785"
            strokeWidth="2"
          />
        )}
        <path
          strokeWidth="2.4"
          fill="none"
          d="M43 59q3 5 7 0q4 5 7 0m-7 0v-3"
        />
        <ellipse
          cx="50"
          cy="56"
          rx={dog ? 5 : 3}
          ry={dog ? 3.5 : 2}
          fill={kind === 'rabbit' ? '#eb8285' : '#30211e'}
          stroke="none"
        />
        {cat && (
          <path
            strokeWidth="2"
            d="M17 55 5 53m13 7L7 63m76-8 12-2m-13 7 11 3"
          />
        )}
      </g>
    </svg>
  );
});
