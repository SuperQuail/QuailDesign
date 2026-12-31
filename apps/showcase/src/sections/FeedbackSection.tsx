import { useState } from 'react';
import { Alert, App as AntdApp, Button, Dropdown, Modal, Tooltip } from 'antd';
import type { MenuProps } from 'antd';
import { Section } from '../components/Section';

export function FeedbackSection() {
  const { message } = AntdApp.useApp();
  const [abandonOpen, setAbandonOpen] = useState(false);

  const notify = (type: 'success' | 'warning' | 'error' | 'info', content: string) => {
    void message.open({ type, content });
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'save',
      label: <span className="menu-entry"><span>Save checkpoint</span><kbd>F5</kbd></span>,
    },
    {
      key: 'load',
      label: <span className="menu-entry"><span>Load checkpoint</span><kbd>F9</kbd></span>,
    },
    {
      key: 'sync',
      disabled: true,
      label: <span className="menu-entry"><span>Cloud sync</span><kbd>OFFLINE</kbd></span>,
    },
    { type: 'divider' },
    { key: 'abort', danger: true, label: 'Abort sortie' },
  ];

  const onMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'save') notify('success', 'Checkpoint saved to local telemetry');
    else if (key === 'load') notify('info', 'Checkpoint loaded');
    else if (key === 'abort') setAbandonOpen(true);
  };

  return (
    <Section id="feedback" index="03" title="Overlays & feedback" meta="Portal-aware surface stack">
      <div className="actions-row">
        <Dropdown menu={{ items: menuItems, onClick: onMenuClick }} trigger={['click']} placement="bottomLeft">
          <Button>Open menu</Button>
        </Dropdown>
        <Tooltip title="Vector lock requires two confirmation points." placement="top">
          <Button>Hover hint</Button>
        </Tooltip>
        <Button danger onClick={() => setAbandonOpen(true)}>Abandon mission</Button>
        <span className="actions-row__divider" aria-hidden="true" />
        <Button onClick={() => notify('success', 'Callsign verified — welcome aboard')}>Success toast</Button>
        <Button onClick={() => notify('warning', 'Fuel reserve at 18% — plan a top-up')}>Warning toast</Button>
        <Button onClick={() => notify('error', 'Hull breach on deck two — seal immediately')}>Danger toast</Button>
      </div>

      <div className="notice-grid">
        <Alert
          type="success"
          showIcon
          title="Docking clearance granted"
          description="Clamp sequence complete. Transfer tube pressurised."
        />
        <Alert
          type="warning"
          showIcon
          title="Reactor flux unstable"
          description="Route auxiliary power before the next jump."
        />
        <Alert
          type="error"
          showIcon
          title="Hull breach detected"
          description="Seal deck two and hold your vector."
        />
      </div>

      <Modal
        open={abandonOpen}
        title="Abandon this mission?"
        width={460}
        onCancel={() => setAbandonOpen(false)}
        footer={
          <div className="nd-modal-actions">
            <Button type="text" onClick={() => setAbandonOpen(false)}>Keep flying</Button>
            <Button
              type="primary"
              danger
              onClick={() => {
                setAbandonOpen(false);
                notify('info', 'Telemetry purged — returning to hangar');
              }}
            >
              Abandon mission
            </Button>
          </div>
        }
      >
        <p className="modal-copy">
          All mission telemetry and unsaved cargo will be lost. This cannot be undone.
        </p>
        <div className="modal-status">
          <span className="modal-status__key">RISK</span>
          <span className="modal-status__value">IRREVERSIBLE</span>
          <span className="modal-status__line" aria-hidden="true" />
          <span className="modal-status__code">ERR / 0x4D</span>
        </div>
      </Modal>
    </Section>
  );
}
