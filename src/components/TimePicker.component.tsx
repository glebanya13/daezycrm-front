import { TimePicker, TimePickerProps } from 'antd';
import React from 'react';
import cn from 'classnames';
import ru from 'antd/locale/ru_RU';

interface ITimePickerProps {
  wrapperStyle?: React.CSSProperties;
}

const TimePickerComponent: React.FC<ITimePickerProps & TimePickerProps> = ({ wrapperStyle, ...props }) => {
  return (
    <div className={cn('effect__border', 'rounded', 'shadow', { disabled: props.disabled })} style={wrapperStyle}>
      <TimePicker className="component__time_picker rounded" suffixIcon={<></>} clearIcon={<></>} locale={ru.DatePicker} {...props} />
    </div>
  );
};

export default TimePickerComponent;
