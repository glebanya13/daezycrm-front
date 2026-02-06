import { CheckboxOptionType, Radio } from 'antd';
import React from 'react';

const options: CheckboxOptionType[] = [
  {
    label: 'Я – Клиент',
    value: 'client',
  },
  {
    label: 'Я – Компания',
    value: 'company',
  },
];

interface ILoginSwitchProps {
  value: LoginMode;
  onChange: React.Dispatch<React.SetStateAction<LoginMode>>;
}

const LoginSwitch: React.FC<ILoginSwitchProps> = ({ onChange, value }) => {
  return (
    <div className="effect__border rounded shadow" style={{ marginBottom: '2rem' }}>
      <Radio.Group
        value={value}
        onChange={(e) => onChange(e.target.value)}
        options={options}
        optionType="button"
        className="component__login_switch rounded"
        buttonStyle="solid"
      />
    </div>
  );
};

export default LoginSwitch;
