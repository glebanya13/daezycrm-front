import { Select, SelectProps } from 'antd';
import React from 'react';

interface ISelectComponentProps extends SelectProps {}

const SelectComponent: React.FC<ISelectComponentProps> = ({ ...props }) => {
  return (
    <div className="effect__border rounded shadow">
      <Select dropdownStyle={{ backgroundColor: 'var(--bg-color)', width: '100%' }} className="component__select rounded" {...props} />
    </div>
  );
};

export default SelectComponent;
