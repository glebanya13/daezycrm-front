import { Button, Input } from '..';
import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import { Form, Modal, Row, message } from 'antd';
import React from 'react';
import { requiredRule } from '../../hooks/useRules';
import { useSetFinalPriceMutation } from '../../store/apis/appointment.api';

type IChangeFinalPriceProps = CommonComponentProps & Pick<ISetFinalPriceProps, 'appointmentId' | 'branchId'>;

const ChangeFinalPrice: React.FC<CommonModalProps<IChangeFinalPriceProps>> = ({ props, ...modalProps }) => {
  const [form] = Form.useForm();
  const [setFinalPrice] = useSetFinalPriceMutation();

  const onFinish = (values: Pick<ISetFinalPriceProps, 'final_price'>) => {
    setFinalPrice({ appointmentId: props.appointmentId, branchId: props.branchId, final_price: values.final_price })
      .unwrap()
      .then(() => {
        message.success('Стоимость услуги обновлена');
        onCancel({} as any);
      })
      .catch(() => message.error('Ошибка при обновлении стоимости услуги'));
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    modalProps.onCancel?.(e);
  };

  return (
    <Modal {...modalProps} title="Изменение" footer={<></>} onCancel={onCancel}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Row justify="center">
          <Form.Item name="final_price" label="Итоговая стоимость" rules={[requiredRule]}>
            <Input placeholder="220.50" />
          </Form.Item>
          <Form.Item style={{ marginTop: '2rem' }}>
            <Button htmlType="submit">Готово</Button>
          </Form.Item>
        </Row>
      </Form>
    </Modal>
  );
};

export default ChangeFinalPrice;
