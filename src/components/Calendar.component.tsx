import 'dayjs/locale/ru';
import { Calendar, CalendarProps } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { HeaderRender } from 'antd/lib/calendar/generateCalendar';
import React from 'react';
import cn from 'classnames';
import dayjs from 'dayjs';
import { isMobile } from 'react-device-detect';
import ru from 'antd/locale/ru_RU';
import updateLocale from 'dayjs/plugin/updateLocale';

dayjs.locale('ru');

const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

interface ICalendarComponentProps {
  props?: CalendarProps<dayjs.Dayjs>;
  availableDates?: Record<string, number[]>;
  onSelect?(date: dayjs.Dayjs): void;
  value?: dayjs.Dayjs;
}

const CalendarControls: HeaderRender<dayjs.Dayjs> = (m) => {
  const month = m.value.month();
  const year = m.value.year();
  return (
    <div className="calendar__controls">
      <LeftOutlined onClick={() => m.onChange(m.value.clone().month(month - 1))} />
      <span className="calendar_controls__month" style={{ margin: '0 1rem' }}>
        {months[month]} - {year}
      </span>
      <RightOutlined onClick={() => m.onChange(m.value.clone().month(month + 1))} />
    </div>
  );
};

const CalendarComponent: React.FC<ICalendarComponentProps> = ({ props, availableDates, onSelect, value }) => {
  const isDisabledDate = (dayjs: dayjs.Dayjs) => {
    const month = dayjs.month() + 1;
    const day = dayjs.format('D');
    return !!availableDates && !availableDates[month]?.includes(Number(day));
  };

  return (
    <Calendar
      {...props}
      locale={ru.DatePicker}
      fullscreen={false}
      defaultValue={undefined}
      value={value}
      className={cn('component__calendar', { mobile: isMobile })}
      onSelect={onSelect}
      disabledDate={isDisabledDate}
      headerRender={CalendarControls}
    />
  );
};

export default CalendarComponent;
