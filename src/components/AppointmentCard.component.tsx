import { CalendarOutlined, ClockCircleOutlined, EditOutlined, UserOutlined } from '@ant-design/icons';
import React from 'react';
import cn from 'classnames';
import { isMobile } from 'react-device-detect';

const AppointmentCard: React.FC<IAppointmentCardProps> = ({
  onEdit,
  appointment: {
    date,
    time,
    employee,
    service: { title },
  },
}) => {
  return (
    <div className="effect__border rounded shadow" style={{ marginRight: onEdit ? 45 : 0 }}>
      <div className={cn('component__appointment_card', 'rounded', { mobile: isMobile })}>
        <div className="appointment_card__row">
          <CalendarOutlined />
          <span className="appointment_card__row_text">{new Date(date).toLocaleDateString()}</span>
        </div>
        <div className="appointment_card__row">
          <ClockCircleOutlined />
          <span className="appointment_card__row_text">{time}</span>
        </div>
        <div className="appointment_card__row">
          <UserOutlined />
          <span className="appointment_card__row_text">{employee.name}</span>
        </div>
        <div className="appointment_card__row">
          <EditOutlined />
          <span className="appointment_card__row_text">{title}</span>
        </div>
        {onEdit && (
          <div onClick={onEdit} className="link_button__delete">
            <EditOutlined />
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentCard;
