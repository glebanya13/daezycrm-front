import { Avatar, Row, Timeline, TimelineItemProps, message } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import React from 'react';
import cn from 'classnames';
import { isEmpty } from 'lodash';
import { isMobile } from 'react-device-detect';

const EmployeeCard: React.FC<IEmployeeCardProps> = ({ employee, hoverable, isDisabled, appointment, onDelete, onClick, wrapperStyle }) => {
  return (
    <div
      className={cn('effect__border', 'rounded', { disabled: isDisabled })}
      style={{ position: 'relative', margin: onDelete ? '0 45px' : undefined, ...wrapperStyle }}
    >
      <div
        onClick={isDisabled ? () => message.info('Сотрудник недоступен для выбора') : onClick}
        className={cn(
          'component__employee_card',
          'rounded',
          'shadow',
          { disabled: isDisabled },
          { hoverable: hoverable && !isDisabled },
          { mobile: isMobile }
        )}
      >
        <div className="employee_card__info">
          <Avatar src={employee.photo} size={80} style={{ width: '80px' }} />
          <div className="employee_info__text">
            <span style={{ fontSize: '1.25rem' }}>{employee.name}</span>
            <span style={{ fontSize: '1rem' }}>{employee.discharge}</span>
          </div>
        </div>
        {!isEmpty(appointment) && (
          <div className="employee_card__appointment">
            <Row justify="start" style={{ marginTop: '1rem' }}>
              <Timeline
                items={
                  [
                    appointment.service && {
                      children: appointment.service?.title,
                      style: { color: 'var(--font-color)', paddingBottom: '0.25rem' },
                    },
                    appointment.date && {
                      children: appointment.date?.format('DD.MM.YYYY'),
                      style: { color: 'var(--font-color)', paddingBottom: '0.25rem' },
                    },
                    appointment.time && {
                      children: appointment.time,
                      style: { color: 'var(--font-color)', paddingBottom: '0.25rem' },
                    },
                  ] as TimelineItemProps[]
                }
              />
            </Row>
          </div>
        )}
      </div>
      {onDelete && <CloseOutlined className="link_button__delete" onClick={() => onDelete(employee.id)} />}
    </div>
  );
};

export default EmployeeCard;
