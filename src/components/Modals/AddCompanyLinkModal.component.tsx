import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import { Form, Modal, Row, message } from 'antd';
import Button from '../Button.component';
import { DefaultOptionType } from 'antd/lib/select';
import Input from '../Input.component';
import React from 'react';
import Select from '../Select.component';
import { requiredRule } from '../../hooks/useRules';
import { useAddCompanyLinkMutation } from '../../store/apis/company.api';

interface IAddCompanyLinkModalProps extends CommonComponentProps {
  company_id: number;
}

const urlTypes: DefaultOptionType[] = [
  { label: 'VK', value: 'vk' },
  { label: 'WhatsApp', value: 'wa' },
  { label: 'Telegram', value: 'tg' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'Веб-сайт', value: 'web' },
];

const AddCompanyLinkModal: React.FC<CommonModalProps<IAddCompanyLinkModalProps, ICreateScheduleProps>> = ({ props, ...modalProps }) => {
  const [form] = Form.useForm();
  const [addLink] = useAddCompanyLinkMutation();

  const handleAddLink = async (body: IAddCompanyLinkProps) => {
    if (!body.title) return message.warning('Выберите тип ссылки');
    if (!body.link) return message.warning('Укажите ссылку');
    addLink({ body, companyId: props.company_id })
      .then(() => message.success('Ссылка добавлена'))
      .catch(() => message.error('Ошибка при добавлении ссылки'));
    onCancel({} as any);
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    modalProps.onCancel?.(e);
  };

  return (
    <Modal {...modalProps} title="Добавление ссылки" footer={<></>} onCancel={onCancel}>
      <Form form={form} layout="vertical" onFinish={handleAddLink}>
        <Row justify="center">
          <Form.Item name="title" label="Тип ссылки" rules={[requiredRule]}>
            <Select options={urlTypes} />
          </Form.Item>
          <Form.Item name="link" label="Ссылка" rules={[requiredRule]}>
            <Input />
          </Form.Item>
          <Form.Item style={{ marginTop: '2rem' }}>
            <Button htmlType="submit">Готово</Button>
          </Form.Item>
        </Row>
      </Form>
    </Modal>
  );
};

export default AddCompanyLinkModal;
