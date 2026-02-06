import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { DatePicker } from 'antd';
import React from 'react';
import dayjs from 'dayjs';
import ru from 'antd/locale/ru_RU';

interface IDatePickerProps {
  value: dayjs.Dayjs;
  setValue(date: dayjs.Dayjs): void;
}

const DatePickerComponent: React.FC<IDatePickerProps> = ({ setValue, value }) => {
  return (
    <div className="calendar__controls">
      <LeftOutlined onClick={() => setValue(value.clone().day(value.day() - 1))} />
      <span className="calendar_controls__month">
        <DatePicker
          suffixIcon={<></>}
          clearIcon={<></>}
          bordered={false}
          locale={ru.DatePicker}
          value={value}
          format="DD.MM.YYYY"
          onChange={(x) => setValue(x ?? value)}
        />
      </span>
      <RightOutlined onClick={() => setValue(value.clone().day(value.day() + 1))} />
    </div>
  );
};

export default DatePickerComponent;
