import { BackButton, Button, Input } from '../../components';
import { Form, Row, Typography, message } from 'antd';
import { useGetCompanyQuery, useSendDesignRequestMutation } from '../../store/apis/company.api';
import ContentWrapper from '../../components/ContentWrapper.component';
import React from 'react';
import { isMobile } from 'react-device-detect';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useNavigate } from 'react-router-dom';
import usePhoneNumber from '../../hooks/usePhoneNumber';

const { Paragraph } = Typography;

const isSendDesignRequestProps = (data: any): data is ISendDesignRequestProps => data.name && data.phone_number;

const CompanyDesign: React.FC = () => {
  const { info } = useAppSelector((state) => state.client);
  const { data } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const [sendDesignRequest, { isLoading }] = useSendDesignRequestMutation();
  const { validate } = usePhoneNumber();
  const [form] = Form.useForm();
  const nav = useNavigate();

  const onSubmit = (data: any) => {
    let { phone_number, name } = data;
    phone_number = validate(phone_number);
    if (!isSendDesignRequestProps(data) || !phone_number || !info?.company_id) return;
    sendDesignRequest({ body: { name, phone_number }, companyId: info.company_id })
      .unwrap()
      .then(() => {
        message.success('Ваш запрос отправлен. Ожидайте звонка');
        form.resetFields();
      })
      .catch(() => message.error('Ошибка при отправке заявки'));
  };

  return (
    <ContentWrapper title="Индивидуальный дизайн" image={data?.logo}>
      <Paragraph className={['design_request__text', isMobile ? 'mobile' : null].join(' ')}>
        Вы можете заказать индивидуальный дизайн под свой сайт/фирменный стиль
      </Paragraph>
      <Paragraph className={['design_request__text', isMobile ? 'mobile' : null].join(' ')} style={{ marginBottom: '2rem' }}>
        Оставьте заявку и наш менеджер свяжется с Вами в ближайшее время
      </Paragraph>
      <Form form={form} onFinish={onSubmit}>
        <Form.Item name="name">
          <Input placeholder="Ваше Имя" />
        </Form.Item>
        <Form.Item name="phone_number">
          <Input placeholder="Ваш телефон" />
        </Form.Item>
        <Form.Item>
          <Button htmlType="submit" disabled={isLoading} loading={isLoading}>
            Оставить заявку
          </Button>
          <Row justify="center">
            <BackButton />
          </Row>
        </Form.Item>
      </Form>
    </ContentWrapper>
  );
};

export default CompanyDesign;
