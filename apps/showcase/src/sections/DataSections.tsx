import { useState } from 'react';
import { Pagination, Progress, Table, Tabs, Tag } from 'antd';
import type { TableProps, TabsProps } from 'antd';
import { Section } from '../components/Section';

/* ============================== Tabs ============================== */
const TAB_ITEMS: TabsProps['items'] = [
  {
    key: 'ship',
    label: 'Ship',
    children: (
      <p className="tab-copy">Neo-class frigate, refitted three times. All primary systems report nominal.</p>
    ),
  },
  {
    key: 'crew',
    label: 'Crew',
    children: (
      <p className="tab-copy">Twelve operators on watch. Two billets open for the next rotation.</p>
    ),
  },
  {
    key: 'cargo',
    label: 'Cargo',
    disabled: true,
    children: <p className="tab-copy">Manifest sealed while the drive is hot.</p>,
  },
];

export function TabsSection() {
  return (
    <Section id="tabs" index="04" title="Tabs" meta="Numbered channels / 02 live">
      <div className="tabs-stage">
        <Tabs defaultActiveKey="ship" items={TAB_ITEMS} />
      </div>
    </Section>
  );
}

/* ============================== Readouts ============================== */
interface Readout {
  label: string;
  value: number;
  status?: 'normal' | 'exception' | 'success' | 'active';
}

const READOUTS: Readout[] = [
  { label: 'Downloading supply data', value: 64 },
  { label: 'Reactor load', value: 63 },
  { label: 'Shields', value: 30, status: 'exception' },
  { label: 'Fuel', value: 78, status: 'success' },
];

const gaugeFormat = (value?: number) => (
  <span className="gauge__value">
    {value ?? 0}
    <small>%</small>
  </span>
);

export function ReadoutsSection() {
  return (
    <Section id="readouts" index="05" title="Readouts" meta="Telemetry / signal states">
      <div className="readouts-grid">
        <div className="readout-stack">
          {READOUTS.map((readout) => (
            <div className="readout-row" key={readout.label}>
              <div className="readout-row__head">
                <span className="readout-row__label">{readout.label}</span>
                <span className={'readout-row__value' + (readout.status === 'exception' ? ' is-alert' : readout.status === 'success' ? ' is-ok' : '')}>
                  {readout.value}%
                </span>
              </div>
              <Progress
                percent={readout.value}
                status={readout.status ?? 'normal'}
                showInfo={false}
                aria-label={readout.label}
              />
            </div>
          ))}
        </div>

        <div className="readout-side">
          <div className="gauges">
            <div className="gauge">
              <Progress type="dashboard" percent={72} size={138} strokeWidth={5} format={gaugeFormat} />
              <span className="gauge__label">Signal lock</span>
            </div>
            <div className="gauge gauge--danger">
              <Progress type="dashboard" percent={91} size={138} strokeWidth={5} status="exception" format={gaugeFormat} />
              <span className="gauge__label">Thermal load</span>
            </div>
          </div>

          <div className="big-stat">
            <span className="big-stat__label">CREDITS ON ACCOUNT</span>
            <span className="big-stat__value">48,210</span>
            <span className="big-stat__sub">+ 2,480 this cycle</span>
          </div>
        </div>
      </div>

      <div className="status-strip">
        <span className="status-strip__label">SYSTEM STATE</span>
        <div className="status-strip__tags">
          <Tag className="status-tag" color="processing">Active</Tag>
          <Tag className="status-tag" color="success">Nominal</Tag>
          <Tag className="status-tag" color="warning">Degraded</Tag>
          <Tag className="status-tag" color="error">Breach</Tag>
          <Tag className="status-tag">Standby</Tag>
        </div>
      </div>
    </Section>
  );
}

/* ============================== Telemetry table ============================== */
type TagColor = 'processing' | 'success' | 'warning' | 'error' | 'default';

interface TelemetryRow {
  key: string;
  system: string;
  code: string;
  load: number;
  state: { label: string; color: TagColor };
}

type RawRow = [system: string, code: string, load: number, label: string, color: TagColor];

const RAW_ROWS: RawRow[] = [
  ['Reactor core', 'R-01', 63, 'ACTIVE', 'processing'],
  ['Forward shields', 'S-02', 72, 'NOMINAL', 'success'],
  ['Port thruster', 'T-03', 45, 'STANDBY', 'default'],
  ['Nav array', 'N-04', 38, 'DEGRADED', 'warning'],
  ['Life support', 'L-05', 91, 'NOMINAL', 'success'],
  ['Coolant loop', 'C-06', 57, 'ACTIVE', 'processing'],
  ['Sensor mast', 'E-07', 84, 'NOMINAL', 'success'],
  ['Cargo clamp', 'G-08', 22, 'STANDBY', 'default'],
  ['Hull integrity', 'H-09', 88, 'NOMINAL', 'success'],
  ['Port shields', 'S-10', 30, 'BREACH', 'error'],
  ['Starboard drive', 'T-11', 66, 'ACTIVE', 'processing'],
  ['Quantum relay', 'Q-12', 77, 'NOMINAL', 'success'],
  ['Cryo bay', 'B-13', 94, 'NOMINAL', 'success'],
  ['Comms array', 'M-14', 41, 'DEGRADED', 'warning'],
  ['Targeting grid', 'W-15', 55, 'ACTIVE', 'processing'],
  ['Aft shields', 'S-16', 82, 'NOMINAL', 'success'],
  ['Fuel cells', 'F-17', 78, 'NOMINAL', 'success'],
  ['Air scrubber', 'A-18', 93, 'NOMINAL', 'success'],
  ['Docking ring', 'D-19', 69, 'STANDBY', 'default'],
  ['Escape pods', 'P-20', 100, 'NOMINAL', 'success'],
];

const TELEMETRY: TelemetryRow[] = RAW_ROWS.map(([system, code, load, label, color], index) => ({
  key: String(index + 1).padStart(2, '0'),
  system,
  code,
  load,
  state: { label, color },
}));

const PAGE_SIZE = 5;
const PAGE_COUNT = Math.ceil(TELEMETRY.length / PAGE_SIZE);

const COLUMNS: TableProps<TelemetryRow>['columns'] = [
  {
    title: 'System',
    dataIndex: 'system',
    key: 'system',
    render: (value: string) => <span className="table-system">{value}</span>,
  },
  {
    title: 'Code',
    dataIndex: 'code',
    key: 'code',
    responsive: ['sm'],
    render: (value: string) => <span className="table-code">{value}</span>,
  },
  {
    title: 'Load',
    dataIndex: 'load',
    key: 'load',
    align: 'right',
    render: (value: number) => <span className="table-load">{value}%</span>,
  },
  {
    title: 'State',
    dataIndex: 'state',
    key: 'state',
    render: (state: TelemetryRow['state']) => <Tag color={state.color}>{state.label}</Tag>,
  },
];

export function TelemetrySection() {
  const [page, setPage] = useState(1);
  const rows = TELEMETRY.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <Section id="telemetry" index="06" title="Telemetry" meta="Table / paginated log">
      <div className="telemetry-stage">
        <Table<TelemetryRow>
          className="nd-table"
          columns={COLUMNS}
          dataSource={rows}
          pagination={false}
          rowKey="key"
          scroll={{ x: 520 }}
        />
        <div className="telemetry-footer">
          <span className="telemetry-caption">LOG INDEX · {TELEMETRY.length} ENTRIES · PAGE {String(page).padStart(2, '0')}/{String(PAGE_COUNT).padStart(2, '0')}</span>
          <Pagination
            current={page}
            pageSize={PAGE_SIZE}
            total={TELEMETRY.length}
            onChange={(next) => setPage(next)}
            showSizeChanger={false}
          />
        </div>
      </div>
    </Section>
  );
}
