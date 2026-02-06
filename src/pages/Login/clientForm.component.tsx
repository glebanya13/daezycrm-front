import { Button, Checkbox, Input, PhoneInput } from '../../components';
import { Form, message } from 'antd';
import React, { useState } from 'react';
import { phoneCodeRule, phoneRule, requiredRule } from '../../hooks/useRules';
import { useLoginMutation, useSendCodeMutation, useVerifyCodeMutation } from '../../store/apis/client.api';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import usePhoneNumber from '../../hooks/usePhoneNumber';

interface IFormData {
  phone_number: string;
  code?: string;
}

const ClientForm: React.FC = () => {
  const [sendCode, { isLoading: codeSending }] = useSendCodeMutation();
  const [verifyCode, { isLoading: codeVerifying }] = useVerifyCodeMutation();
  const [login, { isLoading: isLogin }] = useLoginMutation();
  const [codeSent, setCodeSend] = useState(false);
  const { doAuth } = useAuth();
  const nav = useNavigate();
  const { validate } = usePhoneNumber();
  const { isPossibleAndValid } = usePhoneNumber();
  const [form] = Form.useForm<{ phone_number: string; code?: string }>();
  const [longSession, setLongSession] = useState(true);

  const handleSendCode = async (values: any) => {
    const phone_number = validate(values.phone_number);
    if (!phone_number) return;
    await sendCode({ body: { phone_number } })
      .unwrap()
      .then(() => setCodeSend(true))
      .catch((error) => message.error(error.data?.message ?? 'Ошибка при отправке кода'));
  };

  const handleVerifyCode = async (values: any) => {
    let { phone_number, code } = values;
    phone_number = validate(phone_number);
    if (!code || !phone_number) return;
    const { error } = (await verifyCode({ body: { phone_number, code } })) as { error?: any };
    if (error) return message.error(error.data?.message ?? 'Ошибка при проверке кода');
    const loginData = (await login({ body: { phone_number } })) as { data?: ISuccessAuthResponse; error?: any };
    if (!loginData.data) {
      if (loginData.error.status === 404) nav(`../sign-up?mode=client&phone=${phone_number}`);
      return message.error(loginData.error.data?.message ?? 'Ошибка при входе в аккаунт');
    }
    await doAuth(loginData.data, longSession);
  };

  const onFinish = (values: IFormData) => {
    if (!isPossibleAndValid(values.phone_number)) return message.error('Введен некорректный номер');
    codeSent ? handleVerifyCode(values) : handleSendCode(values);
  };

  return (
    <Form form={form} onFinish={onFinish}>
      <Form.Item name="phone_number" rules={[requiredRule, phoneRule]}>
        <PhoneInput disabled={codeSent} />
      </Form.Item>
      {codeSent && (
        <Form.Item name="code" rules={[requiredRule, phoneCodeRule]}>
          <Input placeholder="Введите код из SMS" maxLength={6} />
        </Form.Item>
      )}
      <Form.Item>
        <Checkbox checked={longSession} onChange={() => setLongSession((x) => !x)}>
          Запомнить
        </Checkbox>
      </Form.Item>
      <Form.Item>
        <Button disabled={codeSending || codeVerifying || isLogin} loading={codeSending || codeVerifying || isLogin} htmlType="submit">
          {codeSent ? 'Войти' : 'Отправить код'}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ClientForm;
