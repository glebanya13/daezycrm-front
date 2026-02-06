import { Button, PasswordInput } from '..';
import { Form, Modal, Row, message } from 'antd';
import { requiredRule, samePassword } from '../../hooks/useRules';
import { CommonModalProps } from '../../hooks/useModal';
import React from 'react';
import { useChangePasswordMutation } from '../../store/apis/client.api';

const isChangePasswordBody = (data: any): data is IChangePasswordBody => 'old_password' in data && 'password' in data && 'confirm_password' in data;

const ChangePasswordModal: React.FC<CommonModalProps> = ({ props, ...modalProps }) => {
  const [form] = Form.useForm();
  const password = Form.useWatch('password', form);
  const [changePassword] = useChangePasswordMutation();

  const handleSubmit = async (body: any) => {
    if (!isChangePasswordBody(body)) return;
    changePassword({ body })
      .unwrap()
      .then(() => {
        message.success('Пароль успешно сменен');
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при смене пароля'));
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    modalProps.onCancel?.(e);
  };

  return (
    <Modal {...modalProps} onCancel={onCancel} title={'Смена пароля'} footer={<></>}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Row justify="center">
          <Form.Item label="Старый пароль" name="old_password" rules={[requiredRule]}>
            <PasswordInput />
          </Form.Item>
        </Row>
        <Row justify="center">
          <Form.Item label="Новый пароль" name="password" rules={[requiredRule]}>
            <PasswordInput />
          </Form.Item>
        </Row>
        <Row justify="center">
          <Form.Item label="Повторите новый пароль" name="confirm_password" rules={[requiredRule, samePassword(password)]}>
            <PasswordInput />
          </Form.Item>
        </Row>
        <Row justify="center">
          <Form.Item>
            <Button htmlType="submit">Сменить пароль</Button>
          </Form.Item>
        </Row>
      </Form>
    </Modal>
  );
};

export default ChangePasswordModal;
