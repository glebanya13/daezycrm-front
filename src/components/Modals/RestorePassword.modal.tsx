import { Button, ConfirmPhone, PasswordInput, SendPhoneCode } from '..';
import { Form, Modal, Row, message } from 'antd';
import React, { useState } from 'react';
import { requiredRule, samePassword } from '../../hooks/useRules';
import { CommonModalProps } from '../../hooks/useModal';
import { useRestorePasswordMutation } from '../../store/apis/client.api';

const RestorePasswordModal: React.FC<CommonModalProps> = ({ props, ...modalProps }) => {
  const [restoreForm] = Form.useForm();
  const [phoneForm] = Form.useForm();
  const [phoneConfirmed, setPhoneConfirmed] = useState(false);
  const [phone, setPhone] = useState<string>();
  const password = Form.useWatch('password', restoreForm);
  const [restorePassword] = useRestorePasswordMutation();

  const handleSubmit = async (data: any) => {
    if (!phone) return;
    const body: IRestorePasswordProps = { phone_number: phone, password: data.password };
    restorePassword(body)
      .unwrap()
      .then(() => {
        message.success('Пароль успешно сменен');
        onCancel({} as any);
      })
      .catch((error) => message.error(error.data?.message ?? 'Ошибка при смене пароля'));
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    restoreForm.resetFields();
    phoneForm.resetFields();
    setPhone(undefined);
    setPhoneConfirmed(false);
    modalProps.onCancel?.(e);
  };

  const restoreFormComponent = (
    <Form form={restoreForm} layout="vertical" onFinish={handleSubmit}>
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
  );

  return (
    <Modal {...modalProps} onCancel={onCancel} title={'Смена пароля'} footer={<></>}>
      {!phone && <SendPhoneCode onSuccess={setPhone} />}
      {!!phone && !phoneConfirmed && <ConfirmPhone phoneNumber={phone} onSuccess={() => setPhoneConfirmed(true)} />}
      {!!phone && !!phoneConfirmed && restoreFormComponent}
    </Modal>
  );
};

export default RestorePasswordModal;
