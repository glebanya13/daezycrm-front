import Input, { IInputComponentProps } from './Input.component';
import React, { useState } from 'react';
import usePhoneNumber from '../hooks/usePhoneNumber';

const PhoneInput: React.FC<IInputComponentProps> = (props) => {
  const { validate } = usePhoneNumber();
  const [phone, setPhone] = useState('');
  return (
    <Input
      {...props}
      placeholder="+7 (987) 654-32-10"
      value={phone}
      onChange={(e) => {
        setPhone(validate(e.target.value) ?? e.target.value);
        props.onChange?.(e);
      }}
      type="phone"
      inputMode="tel"
    />
  );
};

export default PhoneInput;
