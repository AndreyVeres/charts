import { memo, type FC } from 'react';
import styles from './pie-legend.module.scss';

type Props = {
  labels: string[];
  colors: string[];
};

export const PieLegend: FC<Props> = memo(({ labels, colors }) => {
  return (
    <ul className={styles.ul}>
      {labels.map((label, idx) => (
        <li
          className={styles.item}
          key={idx}
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'default',
            marginBottom: 6,
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: 12,
              height: 12,
              backgroundColor: colors[idx],
              borderRadius: '50%',
              marginRight: 8,
            }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
});
