import { Checkbox, TimePicker } from '..';
import { Col, Form, Modal, Row, message } from 'antd';
import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import React, { useEffect, useState } from 'react';
import {
  useCreateServicesMutation,
  useDeleteServiceGroupMutation,
  useDeleteServicesMutation,
  useDeleteSuperGroupMutation,
  useUpdateServiceMutation,
} from '../../store/apis/service.api';
import Button from '../Button.component';
import Input from '../Input.component';
import TextArea from 'antd/lib/input/TextArea';
import dayjs from 'dayjs';
import { requiredRule } from '../../hooks/useRules';

interface ICreateServiceModalProps extends CommonComponentProps {
  branchId: number;
  service?: IService;
  groupId?: number;
  superGroupId?: number;
}

const CreateServiceModal: React.FC<CommonModalProps<ICreateServiceModalProps, ICreateServiceProps>> = ({ onSubmit, props, ...modalProps }) => {
  const [form] = Form.useForm();
  const [createService] = useCreateServicesMutation();
  const [deleteService] = useDeleteServicesMutation();
  const [updateService] = useUpdateServiceMutation();
  const [deleteServiceGroup] = useDeleteServiceGroupMutation();
  const [deleteSuperGroup] = useDeleteSuperGroupMutation();
  const [priceToSame, setPriceToSame] = useState(true);
  const [priceVisible, setPriceVisible] = useState(true);

  const checkServiceForm = (data: any): data is ICreateServiceProps =>
    'title' in data && 'price_from' in data && 'price_to' in data && 'duration' in data && 'is_price_visible' in data;

  const onCreate = (data: any) => {
    const body = {
      ...data,
      duration: data.duration.format('HH:mm:ss'),
      price_to: priceToSame ? data.price_from : data.price_to,
      is_price_visible: priceVisible,
    };
    if (!checkServiceForm(body)) return;
    createService({ body: [body], branchId: props.branchId })
      .unwrap()
      .then(() => {
        message.success('Услуга создана');
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при создании услуги'));
  };

  const onUpdate = (data: any) => {
    const body = {
      ...data,
      duration: data.duration.format('HH:mm:ss'),
      price_to: priceToSame ? data.price_from : data.price_to,
      is_price_visible: priceVisible,
    };
    if (!checkServiceForm(body) || !props.service) return;
    updateService({ body, branchId: props.branchId, serviceId: props.service.id })
      .unwrap()
      .then(() => {
        message.success('Услуга обновлена');
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при обновлении услуги'));
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    modalProps.onCancel?.(e);
  };

  const onOk = async () => {
    const { branchId, service, groupId, superGroupId } = props;
    if (!service) return;
    try {
      const requests = [deleteService({ branchId, serviceId: service.id }).unwrap()];
      if (groupId) requests.push(deleteServiceGroup({ branchId, id: groupId }).unwrap());
      if (superGroupId) requests.push(deleteSuperGroup({ branchId, id: superGroupId }).unwrap());
      await Promise.all(requests);
      message.success('Услуга удалена');
      onCancel({} as any);
    } catch (error) {
      message.error('Ошибка при удалении услуги');
    }
  };

  const getText = () => {
    const { groupId, superGroupId } = props;
    if (groupId && superGroupId) return 'Вместе с последней услугой удалится категория и раздел. ';
    if (groupId) return 'Вместе с последней услугой удалится категория. ';
    return '';
  };

  const onDelete = () => {
    if (!props.service) return;
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `${getText()}Вы действительно хотите удалить услугу?`,
      okText: 'Да, удалить',
      cancelText: 'Нет, оставить',
      onOk,
    });
  };

  useEffect(() => {
    if (!props.service) return;
    const { title, duration, description, price_from_field, price_to_field, is_price_visible_field } = props.service;
    form.setFields([{ name: 'title', value: title }]);
    form.setFields([{ name: 'duration', value: dayjs(`${dayjs().format('MM/DD/YYYY')} ${duration}`) }]);
    form.setFields([{ name: 'description', value: description }]);
    form.setFields([{ name: 'price_from', value: price_from_field }]);
    if (price_from_field !== price_to_field) {
      setPriceToSame(false);
      form.setFields([{ name: 'price_to', value: price_to_field }]);
    }
    setPriceVisible(!!is_price_visible_field);
  }, [props]);

  return (
    <Modal {...modalProps} onCancel={onCancel} title={`${props.service ? 'Обновление' : 'Создание'} услуги`} footer={<></>}>
      <Form form={form} layout="vertical" onFinish={props.service ? onUpdate : onCreate}>
        <Row justify="center">
          <Form.Item>
            <Row justify="space-around">
              <Col span={11}>
                <Form.Item name="title" label="Наименование" rules={[requiredRule]}>
                  <Input wrapperStyle={{ marginBottom: 0 }} style={{ minWidth: '100%', width: '100%' }} />
                </Form.Item>
              </Col>
              <Col span={11}>
                <Form.Item name="duration" label="Продолжительность" rules={[requiredRule]}>
                  <TimePicker wrapperStyle={{ marginBottom: 0, width: 'unset' }} style={{ minWidth: '100%', width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>
          <Form.Item name="description" label="Доп.информация">
            <div className="effect__border rounded shadow" style={{ marginBottom: 0 }}>
              <TextArea rows={2} className="component__input rounded " />
            </div>
          </Form.Item>
          <Form.Item>
            <Row justify="space-around">
              <Col span={priceToSame ? 24 : 11}>
                <Form.Item style={{ marginBottom: 0 }} name="price_from" label="Цена (от)" rules={[requiredRule]}>
                  <Input placeholder="490.00" wrapperStyle={{ marginBottom: 0 }} style={{ minWidth: '100%', width: '100%' }} maxLength={10} />
                </Form.Item>
                <Form.Item>
                  <Checkbox checked={priceToSame} onChange={() => setPriceToSame((x) => !x)}>
                    Цена (до) совпадает
                  </Checkbox>
                </Form.Item>
                <Form.Item>
                  <Checkbox checked={priceVisible} onChange={() => setPriceVisible((x) => !x)}>
                    Показывать цену клиентам
                  </Checkbox>
                </Form.Item>
              </Col>
              {!priceToSame && (
                <Col span={11}>
                  <Form.Item style={{ marginBottom: 0 }} name="price_to" label="Цена (до)" rules={[requiredRule]}>
                    <Input placeholder={'990.00'} wrapperStyle={{ marginBottom: 0 }} style={{ minWidth: '100%', width: '100%' }} maxLength={10} />
                  </Form.Item>
                </Col>
              )}
            </Row>
          </Form.Item>
          <Form.Item>
            <Row justify="center">
              <Button htmlType="submit">{props.service ? 'Обновить' : 'Создать'}</Button>
            </Row>
          </Form.Item>
          <Form.Item hidden={!props.service}>
            <Row justify="center">
              <Button onClick={onDelete}>Удалить услугу</Button>
            </Row>
          </Form.Item>
        </Row>
      </Form>
    </Modal>
  );
};

export default CreateServiceModal;
