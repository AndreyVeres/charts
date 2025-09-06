import { Flex, Table, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import styles from './info.module.scss';
import { PieLegend } from './pie-legend/pie-legend';
import { chartColors, getHoverColors } from '../colors';
import { normalizeData, type Holder } from '../normalize-data';

ChartJS.register(ArcElement, Tooltip, Legend);

export const Info = () => {
  const [data, setData] = useState<Holder[]>([]);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const getData = async (): Promise<Record<string, Holder[]>> => {
      const data = await fetch('data.json');
      return await data.json();
    };

    getData().then(data => {
      setData(normalizeData(data['SBER']));
    });
  }, []);

  const labels = data.map(({ holder }) => holder);
  const persents = data.map(({ share_percent }) => share_percent);

  return (
    <Flex className={styles.info} vertical align='start'>
      <h3 className={styles.title}>Структура акционеров</h3>
      {!!data.length && (
        <Flex className={styles.content} gap={32}>
          <Flex className={styles.tableContainer} vertical gap={12}>
            <Table<Holder>
              columns={[
                {
                  title: 'Держатель акции',
                  dataIndex: 'holder',
                },
                {
                  title: '% Доли',
                  dataIndex: 'share_percent',
                  render: value => <>{value + ' %'} </>,
                },
              ]}
              rowKey={'holder'}
              dataSource={data}
              pagination={false}
              bordered
              className={styles.table}
            />
            <Typography.Text className={styles.updateTime}>
              Дата последнего обновления этой структуры: {new Date().toLocaleDateString('ru-RU')}
            </Typography.Text>
          </Flex>

          <Flex className={styles.chartContainer} flex={1}>
            <Pie
              width={300}
              height={300}
              className={styles.pie}
              options={{
                cutout: '60%',
                onHover: (event, elements, chart) => {
                  if (event.native) {
                    const canvas = event.native.target as HTMLCanvasElement;
                    canvas.style.cursor = elements.length > 0 ? 'pointer' : 'default';
                  }

                  if (chart && chart.data.datasets[0]) {
                    const activeIndex = elements.length > 0 ? elements[0].index : null;
                    chart.data.datasets[0].backgroundColor = getHoverColors(activeIndex);
                    chart.update();
                  }
                },
                aspectRatio: 1,
                plugins: {
                  legend: {
                    display: false,
                  },
                  tooltip: {
                    displayColors: false,
                    intersect: false,
                    enabled: false,
                    external(ctx) {
                      const { chart, tooltip } = ctx;
                      const tooltipEl = tooltipRef.current;

                      if (!tooltipEl) return;

                      if (!tooltipEl) {
                        const el = document.createElement('div');
                        el.id = 'custom-tooltip';
                        el.style.position = 'absolute';
                        el.style.background = '#fff';
                        el.style.border = '1px solid #cdcfd2';
                        el.style.padding = '8px';
                        el.style.pointerEvents = 'none';
                        el.style.transition = 'all 0.1s ease';
                      }

                      if (tooltip.opacity === 0) {
                        tooltipEl.style.opacity = '0';
                        return;
                      }

                      const position = chart.canvas.getBoundingClientRect();
                      tooltipEl.style.opacity = '1';
                      tooltipEl.style.left = position.left + window.pageXOffset + tooltip.caretX + 'px';
                      tooltipEl.style.top = position.top + window.pageYOffset + tooltip.caretY + 'px';

                      if (tooltip.body) {
                        const bodyLines = tooltip.body.map(b => b.lines);
                        tooltipEl.innerHTML = `<div>${tooltip.title}</div><div>${bodyLines.join('<br/>')} %</div>`;
                      }
                    },
                  },
                },
                maintainAspectRatio: true,
              }}
              data={{
                labels,
                datasets: [
                  {
                    data: persents,
                    backgroundColor: chartColors,
                  },
                ],
              }}
            />

            <PieLegend labels={labels} colors={chartColors} />
            <div className={styles.tooltip} ref={tooltipRef} />
          </Flex>
        </Flex>
      )}
    </Flex>
  );
};
