import { Button, Input, Select } from '..';
import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import { Form, Modal, Row, message } from 'antd';
import React, { useEffect } from 'react';
import { useCreateSuperGroupMutation, useDeleteSuperGroupMutation, useUpdateSuperGroupMutation } from '../../store/apis/service.api';
import { requiredRule } from '../../hooks/useRules';

interface ICreateSuperGroupProps extends CommonComponentProps {
  branchId: number;
  groups: IServiceGroup[];
  selectedGroups?: number[];
  title?: string;
  id?: number;
}

const CreateSuperGroup: React.FC<CommonModalProps<ICreateSuperGroupProps>> = ({ onSubmit, props, ...modalProps }) => {
  const [form] = Form.useForm<Omit<ICreateSuperGroupParams, 'branchId'>>();
  const [createSuperGroup] = useCreateSuperGroupMutation();
  const [updateSuperGroup] = useUpdateSuperGroupMutation();
  const isSuperGroupExist = !!props.id;

  const onCreate = async (params: Omit<ICreateSuperGroupParams, 'branchId'>) => {
    createSuperGroup({ ...params, branchId: props.branchId })
      .unwrap()
      .then(() => {
        message.success(`Раздел "${params.title}" создан`);
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при создании раздела'));
  };

  const onUpdate = async (params: Omit<ICreateSuperGroupParams, 'branchId'>) => {
    if (!props.id) return;
    updateSuperGroup({ ...params, branchId: props.branchId, id: props.id })
      .unwrap()
      .then(() => {
        message.success(`Раздел "${params.title}" обновлен`);
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при обновлении раздела'));
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    modalProps.onCancel?.(e);
  };

  useEffect(() => {
    form.setFields([{ name: 'groups', value: props.selectedGroups }]);
    form.setFields([{ name: 'title', value: props.title }]);
  }, [props]);

  return (
    <Modal {...modalProps} onCancel={onCancel} title={`${isSuperGroupExist ? 'Редактирование' : 'Создание'} раздела`} footer={<></>}>
      <Form form={form} layout="vertical" onFinish={isSuperGroupExist ? onUpdate : onCreate}>
        <Row justify="center">
          <Form.Item name="title" label="Название раздела" rules={[requiredRule]}>
            <Input />
          </Form.Item>
          <Form.Item name="groups" label="Категории раздела" rules={[requiredRule]}>
            <Select mode="multiple" options={props.groups.map((item) => ({ label: item.title, value: item.id }))} />
          </Form.Item>
          <Form.Item>
            <Row justify="center">
              <Button htmlType="submit">{isSuperGroupExist ? 'Обновить' : 'Создать'}</Button>
            </Row>
          </Form.Item>
        </Row>
      </Form>
    </Modal>
  );
};

export default CreateSuperGroup;
