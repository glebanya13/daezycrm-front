import { Button, ButtonProps } from 'antd';
import React from 'react';
import cn from 'classnames';
import { isMobile } from 'react-device-detect';

interface IButtonComponentProps {
  isActive?: boolean;
  wrapperStyle?: React.CSSProperties;
  m_b?: boolean;
}

const ButtonComponent: React.FC<IButtonComponentProps & ButtonProps> = ({ children, m_b, isActive, wrapperStyle, ...props }) => {
  return (
    <div
      className={cn('effect__border', 'rounded', 'shadow', { disabled: props.disabled })}
      style={{ marginBottom: m_b ? '1rem' : undefined, ...wrapperStyle }}
    >
      <Button
        size="large"
        {...props}
        className={cn(
          'component__button',
          'rounded',
          { mobile: isMobile },
          { button__active: isActive },
          { hoverable: !props.disabled },
          props.className
        )}
      >
        {!props.loading ? children : 'Загрузка...'}
      </Button>
    </div>
  );
};

export default ButtonComponent;
