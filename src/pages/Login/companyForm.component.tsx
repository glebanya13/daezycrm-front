import { Button, Checkbox, PasswordInput, PhoneInput } from '../../components';
import { Form, message } from 'antd';
import React, { useState } from 'react';
import { phoneRule, requiredRule } from '../../hooks/useRules';
import { RestorePasswordModal } from '../../components/Modals';
import useAuth from '../../hooks/useAuth';
import { useLoginByPasswordMutation } from '../../store/apis/client.api';
import useModal from '../../hooks/useModal';
import { useNavigate } from 'react-router-dom';
import usePhoneNumber from '../../hooks/usePhoneNumber';

const CompanyForm: React.FC = () => {
  const [login, { isLoading }] = useLoginByPasswordMutation();
  const { doAuth } = useAuth();
  const nav = useNavigate();
  const [form] = Form.useForm<{ phone_number: string; password: string }>();
  const { validate } = usePhoneNumber();
  const [longSession, setLongSession] = useState(true);
  const [openRestorePasswordModal, restorePasswordModal] = useModal(RestorePasswordModal, { key: 'restorePasswordModal' });

  const handleLogin = async (values: any) => {
    let { phone_number, password } = values;
    phone_number = validate(phone_number);
    if (!phone_number || !password) return;
    form.setFieldsValue({ phone_number });
    const { error, data } = (await login({ body: { phone_number, password } })) as { error?: any; data?: ISuccessAuthResponse };
    if (!data) {
      if (error.status === 404) nav(`../sign-up?mode=company&phone=${phone_number}`);
      return message.error(error.data?.message ?? error.message ?? 'Ошибка при входе в аккаунт');
    }
    await doAuth(data, longSession);
  };

  return (
    <Form form={form} onFinish={handleLogin}>
      <Form.Item name="phone_number" rules={[requiredRule, phoneRule]}>
        <PhoneInput />
      </Form.Item>
      <Form.Item name="password" rules={[requiredRule]}>
        <PasswordInput placeholder="Введите пароль" />
      </Form.Item>
      <Form.Item>
        <Checkbox checked={longSession} onChange={() => setLongSession((x) => !x)}>
          Запомнить
        </Checkbox>
      </Form.Item>
      <Form.Item
        help={
          <span className="forgot_password__hint" onClick={() => openRestorePasswordModal()}>
            Забыл пароль?
          </span>
        }
      >
        <Button htmlType="submit" disabled={isLoading} loading={isLoading}>
          Войти
        </Button>
      </Form.Item>
      {restorePasswordModal}
    </Form>
  );
};

export default CompanyForm;
