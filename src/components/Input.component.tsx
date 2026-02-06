import { Input, InputProps, InputRef } from 'antd';
import React from 'react';
import cn from 'classnames';

export interface IInputComponentProps extends InputProps {
  inputRef?: React.MutableRefObject<InputRef>;
  wrapperStyle?: React.CSSProperties;
}

const InputComponent: React.FC<IInputComponentProps> = ({ inputRef, wrapperStyle, ...props }) => {
  return (
    <div className={cn('effect__border', 'rounded', 'shadow', { disabled: props.disabled })} style={wrapperStyle}>
      <Input ref={inputRef} size="large" {...props} className="component__input rounded bordered" style={props.style} />
    </div>
  );
};

export default InputComponent;
