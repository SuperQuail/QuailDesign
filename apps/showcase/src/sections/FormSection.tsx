import { useState } from 'react';
import { App as AntdApp, Button, Checkbox, Form, Input, InputNumber, Radio, Select, Slider, Switch } from 'antd';
import { IconArrowRight } from '../components/Icons';
import { Section } from '../components/Section';

interface FormValues {
  callsign?: string;
  fleet?: string;
}

const MARKERS = { 0: '0', 25: '25', 50: '50', 75: '75', 100: '100' };

export function FormSection() {
  const { message } = AntdApp.useApp();
  const [autopilot, setAutopilot] = useState(true);
  const [sensitivity, setSensitivity] = useState(60);

  const submit = (values: FormValues) => {
    void message.open({
      key: 'callsign',
      type: 'success',
      content: 'Callsign registered' + (values.callsign ? ' — ' + values.callsign : ''),
    });
  };

  return (
    <Section id="forms" index="02" title="Form" meta="Input / selection / calibration">
      <div className="form-layout">
        <Form<FormValues>
          className="nd-form"
          layout="vertical"
          colon={false}
          requiredMark={false}
          onFinish={submit}
          autoComplete="off"
        >
          <Form.Item
            name="callsign"
            label="Callsign"
            extra="Broadcast on the fleet channel."
            rules={[{ required: true, message: 'Enter a callsign' }]}
          >
            <Input placeholder="e.g. Northstar" prefix={<span className="input-prompt" aria-hidden="true">›</span>} />
          </Form.Item>

          <Form.Item label="Locked channel">
            <Input defaultValue="Restricted" disabled aria-label="Locked channel" />
          </Form.Item>

          <Form.Item name="fleet" label="Fleet">
            <Select
              placeholder="Choose a fleet"
              options={[
                { value: 'ursa', label: 'Ursa' },
                { value: 'sagitta', label: 'Sagitta' },
                { value: 'lyra', label: 'Lyra (closed)', disabled: true },
              ]}
            />
          </Form.Item>

          <Form.Item label="Dock bay">
            <InputNumber min={1} max={24} defaultValue={7} style={{ width: '100%', maxWidth: 180 }} aria-label="Dock bay" />
          </Form.Item>

          <div className="slider-field">
            <div className="slider-field__label">
              <span>Sensitivity</span>
              <span>{sensitivity}</span>
            </div>
            <Slider
              min={0}
              max={100}
              value={sensitivity}
              onChange={(value) => setSensitivity(Number(value))}
              marks={MARKERS}
              aria-label="Sensitivity"
            />
          </div>

          <div className="form-actions">
            <Button type="primary" htmlType="submit" icon={<IconArrowRight />} iconPlacement="end">Submit</Button>
          </div>
        </Form>

        <div className="choice-stack" aria-label="Selection controls">
          <div className="choice-group">
            <span className="choice-caption">TOGGLE MATRIX</span>
            <div className="choice-list">
              <Checkbox defaultChecked>Auto evade</Checkbox>
              <Checkbox indeterminate>Some subsystems online</Checkbox>
              <Checkbox disabled>Unavailable option</Checkbox>
            </div>
          </div>

          <div className="choice-group">
            <span className="choice-caption">AUTOPILOT</span>
            <div className="choice-list">
              <label className="switch-row">
                <Switch checked={autopilot} onChange={setAutopilot} aria-label="Autopilot" />
                <span>{autopilot ? 'Engaged' : 'Manual control'}</span>
              </label>
              <label className="switch-row is-disabled">
                <Switch disabled aria-label="Unavailable switch" />
                <span>Unavailable switch</span>
              </label>
            </div>
          </div>

          <div className="choice-group">
            <span className="choice-caption">FLIGHT TIER</span>
            <Radio.Group defaultValue="veteran" className="choice-radio-group">
              <Radio value="recruit">Recruit</Radio>
              <Radio value="veteran">Veteran</Radio>
              <Radio value="legend" disabled>Legend (locked)</Radio>
            </Radio.Group>
          </div>
        </div>
      </div>
    </Section>
  );
}
