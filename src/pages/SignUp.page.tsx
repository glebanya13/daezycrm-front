import { Button, Checkbox, ConfirmPhone, Input, LoginSwitch, PasswordInput, PhoneInput, SendPhoneCode } from '../components';
import { Form, Row, Typography, message } from 'antd';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import React, { useState } from 'react';
import { phoneRule, requiredRule, samePassword } from '../hooks/useRules';
import { ContentWrapper } from '../components';
import useAuth from '../hooks/useAuth';
import usePhoneNumber from '../hooks/usePhoneNumber';
import { useSignUpMutation } from '../store/apis/client.api';

const { Text } = Typography;

const isSignUpBody = (data: any): data is ISignUpBody => 'phone_number' in data && 'surname' in data && 'name' in data && 'is_client' in data;

const SignUp: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<LoginMode>('client');
  const [signUp] = useSignUpMutation();
  const [signUpData, setSignUpData] = useState<ISignUpBody>();
  const { doAuth } = useAuth();
  const [form] = Form.useForm();
  const password = Form.useWatch('password', form);
  const accept = Form.useWatch('accept', form);
  const { validate } = usePhoneNumber();
  const nav = useNavigate();
  const [codeSent, setCodeSent] = useState(false);

  const handleSignUp = async () => {
    if (!signUpData) return;
    await signUp({ body: signUpData })
      .unwrap()
      .then((data) =>
        doAuth(data, true).then(() => {
          message.success('Вы успешно зарегистрировались');
          if (!signUpData.is_client) nav('/i/profile/edit');
          else nav('/');
        })
      )
      .catch(() => message.error('Ошибка при авторизации'));
  };

  const handleCheck = async (values: any) => {
    const body = { ...values, phone_number: validate(values.phone_number), is_client: mode === 'client' };
    if (!isSignUpBody(body)) return;
    setSignUpData(body);
  };

  const props = (
    <Form form={form} onFinish={handleCheck}>
      <Form.Item style={{ margin: 0 }}>
        <Row justify="center">
          <LoginSwitch value={mode} onChange={setMode} />
        </Row>
      </Form.Item>
      <Row justify="center">
        <Form.Item name="name" rules={[requiredRule]}>
          <Input placeholder="Имя" />
        </Form.Item>
      </Row>
      <Row justify="center">
        <Form.Item name="surname" rules={[requiredRule]}>
          <Input placeholder="Фамилия" />
        </Form.Item>
      </Row>
      <Row justify="center">
        <Form.Item name="phone_number" initialValue={searchParams.get('phone')} rules={[requiredRule, phoneRule]}>
          <PhoneInput />
        </Form.Item>
      </Row>
      <Row justify="center">
        <Form.Item name="password" rules={[requiredRule]}>
          <PasswordInput placeholder="Пароль" type="password" />
        </Form.Item>
      </Row>
      <Row justify="center">
        <Form.Item name="confirm_password" rules={[requiredRule, samePassword(password)]}>
          <PasswordInput placeholder="Повторите пароль" type="password" />
        </Form.Item>
      </Row>
      <Row justify="center" style={{ marginTop: '2rem' }}>
        <Form.Item help="Нажимая кнопку «Продолжить»:">
          <Button htmlType="submit" disabled={!accept}>
            Продолжить
          </Button>
        </Form.Item>
      </Row>
      <Form.Item valuePropName="checked" name="accept" initialValue={true} style={{ maxWidth: '300px' }}>
        <Checkbox>
          Я принимаю условия{' '}
          <span>
            <a href={'https://daezycrm.ru/media/files/Terms_of_use_DaezyCRM.pdf'} target="_blank" rel="noreferrer">
              Пользовательского соглашения
            </a>
          </span>{' '}
          и даю своё согласие на обработку моей персональной информации на условиях, определенных{' '}
          <span>
            <a href={'https://daezycrm.ru/media/files/PersonalDataProcessingPolicy_DaezyCRM.pdf'} target="_blank" rel="noreferrer">
              Политикой конфиденциальности
            </a>
          </span>
        </Checkbox>
      </Form.Item>
      <Row justify="center" style={{ marginBottom: '24px' }}>
        <Text>Или</Text>
      </Row>
      <Button onClick={() => nav('/login')}>Войти</Button>
    </Form>
  );

  return (
    <ContentWrapper title="Регистрация">
      {!signUpData && props}
      {!!signUpData && !codeSent && <SendPhoneCode phoneNumber={signUpData.phone_number} onSuccess={() => setCodeSent(true)} />}
      {!!signUpData && !!codeSent && <ConfirmPhone phoneNumber={signUpData.phone_number} onSuccess={handleSignUp} />}
    </ContentWrapper>
  );
};

export default SignUp;
