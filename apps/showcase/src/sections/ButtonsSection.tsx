import { Button } from 'antd';
import { IconSpark, IconTarget } from '../components/Icons';
import { Section } from '../components/Section';

export function ButtonsSection() {
  return (
    <Section id="buttons" index="01" title="Buttons" meta="Signal output / 08 states">
      <div className="button-stage">
        <div className="btn-row">
          <Button type="primary" icon={<IconSpark />}>Primary</Button>
          <Button>Secondary</Button>
          <Button type="text">Ghost</Button>
          <Button danger>Danger</Button>
          <Button disabled>Unavailable</Button>
          <Button loading>Working</Button>
          <Button size="small">Small</Button>
          <Button size="large" type="primary">Large</Button>
        </div>
        <p className="stage-hint">
          <IconTarget aria-hidden="true" />
          <span>Hover or keyboard-focus a control to deploy its lock-on brackets.</span>
        </p>
      </div>
    </Section>
  );
}
