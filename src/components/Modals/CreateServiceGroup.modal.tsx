import { Button, Input, Select } from '..';
import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import { Form, Modal, Row, message } from 'antd';
import React, { useEffect } from 'react';
import {
  useCreateServiceGroupMutation,
  useDeleteServiceGroupMutation,
  useGetServicesQuery,
  useUpdateServiceGroupMutation,
} from '../../store/apis/service.api';
import { requiredRule } from '../../hooks/useRules';

export interface ICreateServiceGroupModalProps extends CommonComponentProps {
  branchId: number;
  services: IService[];
  selectedServices?: number[];
  title?: string;
  id?: number;
}

const CreateServiceGroup: React.FC<CommonModalProps<ICreateServiceGroupModalProps>> = ({ onSubmit, props, ...modalProps }) => {
  const [form] = Form.useForm<Omit<ICreateServiceGroupParams, 'branchId'>>();
  const [createGroup] = useCreateServiceGroupMutation();
  const [updateGroup] = useUpdateServiceGroupMutation();
  const [deleteGroup] = useDeleteServiceGroupMutation();
  const isGroupExist = !!props.id;

  const onCreate = async (params: Omit<ICreateServiceGroupParams, 'branchId'>) => {
    createGroup({ ...params, branchId: props.branchId })
      .unwrap()
      .then(() => {
        message.success(`Категория "${params.title}" создана`);
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при создании категории'));
  };

  const onUpdate = async (params: Omit<ICreateServiceGroupParams, 'branchId'>) => {
    if (!props.id) return;
    updateGroup({ ...params, branchId: props.branchId, id: props.id })
      .unwrap()
      .then(() => {
        message.success(`Категория "${params.title}" обновлена`);
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при обновлении категории'));
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    onSubmit(null);
    modalProps.onCancel?.(e);
  };

  const onDelete = () => {
    const { branchId, id, title } = props;
    if (!id) return;
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `Удалить категорию "${title}"?`,
      okText: 'Да, удалить',
      cancelText: 'Нет, оставить',
      onOk: async () =>
        await deleteGroup({ branchId, id })
          .then(() => {
            message.success(`Категория "${title}" удалена`);
            onCancel({} as any);
          })
          .catch(() => message.error('Ошибка при удалении категории')),
    });
  };

  useEffect(() => {
    form.setFields([{ name: 'services', value: props.selectedServices }]);
    form.setFields([{ name: 'title', value: props.title }]);
  }, [props]);

  return (
    <Modal {...modalProps} onCancel={onCancel} title={`${isGroupExist ? 'Редактирование' : 'Создание'} категории`} footer={<></>}>
      <Form form={form} layout="vertical" onFinish={isGroupExist ? onUpdate : onCreate}>
        <Row justify="center">
          <Form.Item name="title" label="Название категории" rules={[requiredRule]}>
            <Input />
          </Form.Item>
          <Form.Item name="services" label="Услуги категории" rules={[requiredRule]}>
            <Select mode="multiple" options={props.services.map((item) => ({ label: item.title, value: item.id }))} />
          </Form.Item>
          <Form.Item>
            <Row justify="center">
              <Button htmlType="submit">{isGroupExist ? 'Обновить' : 'Создать'}</Button>
            </Row>
          </Form.Item>
          <Form.Item hidden={!isGroupExist} help="* все услуги сохранятся и перейдут в раздел 'Без категории'">
            <Row justify="center">
              <Button onClick={onDelete}>Удалить категорию</Button>
            </Row>
          </Form.Item>
        </Row>
      </Form>
    </Modal>
  );
};

export default CreateServiceGroup;
