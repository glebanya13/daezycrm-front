import { Checkbox, CheckboxProps } from 'antd';
import React from 'react';

const CheckboxComponent: React.FC<CheckboxProps> = ({ children, ...props }) => {
  return <Checkbox {...props}>{children}</Checkbox>;
};

export default CheckboxComponent;
