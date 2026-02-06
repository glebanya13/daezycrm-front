import { Form, Row, message } from 'antd';
import React, { useEffect } from 'react';
import { phoneRule, requiredRule } from '../hooks/useRules';
import { Button } from '.';
import PhoneInput from './PhoneInput.component';
import { useSendCodeMutation } from '../store/apis/client.api';

interface ISendPhoneCodeProps {
  phoneNumber?: string;
  onSuccess?(phoneNumber: string): void | Promise<void>;
  onError?(reason?: any): void | Promise<void>;
}

const SendPhoneCode: React.FC<ISendPhoneCodeProps> = ({ phoneNumber, onSuccess, onError }) => {
  const [phoneForm] = Form.useForm();
  const [sendCode, { isLoading: isSendingCode }] = useSendCodeMutation();

  const handleSendCode = async ({ phone_number }: { phone_number: string }) => {
    await sendCode({ body: { phone_number } })
      .unwrap()
      .then(() => onSuccess?.(phone_number))
      .catch((error) => {
        message.error(error.data?.message ?? 'Ошибка при отправке кода');
        onError?.(error);
      });
  };

  useEffect(() => {
    phoneForm.setFields([{ name: 'phone_number', value: phoneNumber }]);
    if (phoneNumber) handleSendCode({ phone_number: phoneNumber });
  }, []);

  return (
    <Form form={phoneForm} layout="vertical" onFinish={handleSendCode}>
      <Row justify="center">
        <Form.Item name="phone_number" label="Номер телефона" rules={[requiredRule, phoneRule]}>
          <PhoneInput />
        </Form.Item>
      </Row>
      <Row justify="center">
        <Form.Item>
          <Button htmlType="submit" disabled={isSendingCode} loading={isSendingCode}>
            Подтвердить телефон
          </Button>
        </Form.Item>
      </Row>
    </Form>
  );
};

export default SendPhoneCode;
