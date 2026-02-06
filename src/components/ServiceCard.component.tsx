import { Card, Col, Form, Row, Typography, message } from 'antd';
import { CloseOutlined, LoadingOutlined, PlusOutlined } from '@ant-design/icons';
import React, { useEffect, useState } from 'react';
import { Checkbox } from '.';
import Input from './Input.component';
import { entries } from 'lodash';
import { useUpdateServiceMutation } from '../store/apis/service.api';

interface IServiceCardProps {
  item: IService;
  branchId: number;
  onDelete?(id: number): void;
  onAdd?(id: number): void;
  onRemove?(id: number): void;
  isAdded?: boolean;
  canEdit?: boolean;
  wrapperStyle?: React.CSSProperties;
}

const { Text } = Typography;

type ServiceKey = keyof IUpdateServicesBody;

const ServiceCard: React.FC<IServiceCardProps> = ({ item, onDelete, onAdd, onRemove, branchId, isAdded, canEdit, wrapperStyle }) => {
  const [form] = Form.useForm();
  const fields = Form.useWatch<IUpdateServicesBody>([], form);
  const [editedFields, setEditedFields] = useState<ServiceKey[]>([]);
  const [updateService, { isLoading: isUpdating }] = useUpdateServiceMutation();

  const handleReset = () => {
    form.setFields([
      { name: 'title', value: item.title },
      { name: 'description', value: item.description },
      { name: 'price_from', value: item.price_from_field },
      { name: 'price_to', value: item.price_to_field },
      { name: 'duration', value: item.duration },
      { name: 'is_price_visible', value: item.is_price_visible_field },
    ]);
  };

  const handleSave = () => {
    updateService({ body: fields, branchId, serviceId: item.id })
      .unwrap()
      .then(() => {
        message.success(`Услуга "${fields.title}" обновлена`);
        setEditedFields([]);
      })
      .catch(() => message.error('Ошибка при обновлении услуги'));
  };

  const actions = canEdit
    ? [
        <span key="remove" onClick={() => onRemove?.(item.id)}>
          Удалить
        </span>,
        ...(editedFields.length
          ? [
              <span key="save" onClick={handleSave}>
                Сохранить
              </span>,
              <span key="reset" onClick={handleReset}>
                Сбросить
              </span>,
            ]
          : []),
      ]
    : [
        isAdded ? (
          <span key="delete" onClick={() => onDelete?.(item.id)}>
            <CloseOutlined style={{ marginRight: '0.5rem' }} /> Убрать услугу у сотрудника
          </span>
        ) : (
          <span key="add" onClick={() => onAdd?.(item.id)}>
            <PlusOutlined style={{ marginRight: '0.5rem' }} />
            Добавить услугу сотруднику
          </span>
        ),
      ];

  const getHelpText = (key: ServiceKey) => (editedFields.includes(key) ? 'Внесены изменения' : undefined);

  useEffect(() => {
    const diff = entries(fields)
      .filter(([key, value]: [string, any]) => {
        const serviceKey = key as ServiceKey;
        if (serviceKey === 'price_from') return item.price_from_field !== value;
        if (serviceKey === 'price_to') return item.price_to_field !== value;
        if (serviceKey === 'is_price_visible') return item.is_price_visible_field !== value;
        return item[serviceKey] !== value;
      })
      .map(([key]) => key as ServiceKey);
    setEditedFields(diff);
  }, [fields]);

  return (
    <div className="effect__border rounded" style={{ ...wrapperStyle, height: 'unset' }}>
      <Card
        className="component__service_card shadow rounded"
        title={!canEdit ? item.title : undefined}
        actions={isUpdating ? [<LoadingOutlined key="loading" />] : actions}
        style={{ height: '100%' }}
      >
        <Form form={form} layout="vertical" disabled={isUpdating}>
          {!!canEdit && (
            <Form.Item label="Наименование услуги" initialValue={item.title} name="title" help={getHelpText('title')}>
              <Input style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset' }} />
            </Form.Item>
          )}
          <Form.Item label="Доп.информация" initialValue={item.description} name="description" help={getHelpText('description')}>
            {canEdit ? (
              <Input style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset' }} />
            ) : (
              <Text style={{ fontWeight: 500 }}>{item.description ?? '--'}</Text>
            )}
          </Form.Item>
          <Form.Item style={!canEdit ? { marginBottom: '0.5rem' } : undefined}>
            <Row justify="space-between">
              <Col span={11}>
                <Form.Item
                  style={{ marginBottom: 0 }}
                  label="Цена (от)"
                  initialValue={item.price_from_field}
                  name="price_from"
                  help={getHelpText('price_from')}
                >
                  {canEdit ? <Input style={{ minWidth: '100%', width: '100%' }} /> : <Text style={{ fontWeight: 500 }}>{item.price_from_field}</Text>}
                </Form.Item>
              </Col>
              <Col span={11}>
                <Form.Item
                  style={{ marginBottom: 0 }}
                  label="Цена (до)"
                  initialValue={item.price_to_field}
                  name="price_to"
                  help={getHelpText('price_to')}
                >
                  {canEdit ? <Input style={{ minWidth: '100%', width: '100%' }} /> : <Text style={{ fontWeight: 500 }}>{item.price_to_field}</Text>}
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>
          <Form.Item
            valuePropName="checked"
            initialValue={item.is_price_visible_field}
            name="is_price_visible"
            help={getHelpText('is_price_visible')}
          >
            {canEdit ? <Checkbox>Показывать цену клиентам</Checkbox> : <Text>Цена {!item.is_price_visible_field && 'не'} видна клиентам</Text>}
          </Form.Item>
          <Form.Item
            style={{ marginBottom: 0 }}
            label="Продолжительность"
            initialValue={item.duration}
            name="duration"
            help={getHelpText('duration')}
          >
            {canEdit ? (
              <Input style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset' }} />
            ) : (
              <Text style={{ fontWeight: 500 }}>{item.duration}</Text>
            )}
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ServiceCard;
