import { Button, Input } from '.';
import { Form, Row, Typography, message } from 'antd';
import { phoneCodeRule, requiredRule } from '../hooks/useRules';
import React from 'react';
import { useVerifyCodeMutation } from '../store/apis/client.api';

const { Text } = Typography;

interface IConfirmPasswordProps {
  phoneNumber: string;
  onSuccess?(): void | Promise<void>;
  onError?(reason?: any): void | Promise<void>;
}

interface IFormData {
  code: string;
}

const ConfirmPhone: React.FC<IConfirmPasswordProps> = ({ phoneNumber, onError, onSuccess }) => {
  const [verifyCode, { isLoading: isVerifyingCode }] = useVerifyCodeMutation();

  const handleSignUp = async ({ code }: IFormData) => {
    await verifyCode({ body: { code, phone_number: phoneNumber } })
      .unwrap()
      .then(onSuccess)
      .catch((error) => {
        message.error(error.data?.message ?? 'Ошибка при проверке кода');
        onError?.(error);
      });
  };

  return (
    <Form onFinish={handleSignUp}>
      <Row justify="center">
        <Form.Item>
          <Text>На номер {phoneNumber} отправлено сообщение</Text>
        </Form.Item>
      </Row>
      <Row justify="center">
        <Form.Item name="code" rules={[requiredRule, phoneCodeRule]}>
          <Input placeholder="Код" maxLength={6} />
        </Form.Item>
      </Row>
      <Row justify="center" style={{ marginTop: '2rem' }}>
        <Form.Item>
          <Button htmlType="submit" disabled={isVerifyingCode} loading={isVerifyingCode}>
            Проверить код
          </Button>
        </Form.Item>
      </Row>
    </Form>
  );
};

export default ConfirmPhone;
