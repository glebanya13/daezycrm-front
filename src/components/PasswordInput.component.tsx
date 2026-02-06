import { IInputComponentProps } from './Input.component';
import Password from 'antd/lib/input/Password';
import React from 'react';
import cn from 'classnames';

const PasswordInputComponent: React.FC<IInputComponentProps> = ({ inputRef, wrapperStyle, ...props }) => {
  return (
    <div className={cn('effect__border', 'rounded', 'shadow', { disabled: props.disabled })} style={wrapperStyle}>
      <Password ref={inputRef} size="large" {...props} className="component__input rounded bordered" style={props.style} />
    </div>
  );
};

export default PasswordInputComponent;
