import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Card } from 'antd';
import React from 'react';

interface IScheduleCardProps {
  item: {
    id: number;
    short_title: string;
  };
  isSelected: boolean;
  isEdit?: boolean;
  onDelete?(id: string): void;
  onChange?(id: string): void;
  onSelect?(id: string): void;
}

const ScheduleCard: React.FC<IScheduleCardProps> = ({ item, isSelected, onDelete, isEdit, onChange, onSelect }) => {
  return (
    <div key={item.id} className="effect__border rounded">
      <Card
        actions={
          isEdit
            ? [
                <EditOutlined key="edit" onClick={() => onChange?.(String(item.id))} />,
                <DeleteOutlined key="remove" onClick={() => onDelete?.(String(item.id))} />,
              ]
            : [
                <span key="add" style={{ textDecoration: isSelected ? 'underline' : undefined }} onClick={() => onSelect?.(String(item.id))}>
                  {isSelected ? 'Выбрано' : 'Выбрать'}
                </span>,
              ]
        }
        className="component__service_card component__schedule_card shadow rounded empty_card"
        title={item.short_title}
      />
    </div>
  );
};

export default ScheduleCard;
