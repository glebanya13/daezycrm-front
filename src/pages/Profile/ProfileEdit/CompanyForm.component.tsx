import { Avatar, Badge, Form, Row, message } from 'antd';
import { BackButton, Button, Input } from '../../../components';
import { CameraOutlined, PlusOutlined } from '@ant-design/icons';
import { emailRule, requiredRule } from '../../../hooks/useRules';
import { useInitCompanyMutation, useUpdateCompanyMutation } from '../../../store/apis/company.api';
import React from 'react';
import TextArea from 'antd/lib/input/TextArea';
import { UploadPhotoModal } from '../../../components/Modals';
import { useAppActions } from '../../../hooks/useAppActions';
import useModal from '../../../hooks/useModal';
import { useNavigate } from 'react-router-dom';
import { v4 } from 'uuid';

interface ICompanyFormProps {
  company?: ICompany;
}

const CompanyForm: React.FC<ICompanyFormProps> = ({ company }) => {
  const [updateCompany] = useUpdateCompanyMutation();
  const [initCompany] = useInitCompanyMutation();
  const nav = useNavigate();
  const { getMeThunk } = useAppActions();
  const [openPhotoModal, uploadPhotoModal, newLogo] = useModal(UploadPhotoModal, { key: 'photoModal', title: 'Загрузите новое фото' });

  const handleUpdate = async (data: any) => {
    const body = new FormData();
    body.append('title', data.title);
    body.append('work_email', data.work_email);
    body.append('description', data.description);
    if (newLogo) {
      const file = new File([await (await fetch(newLogo)).blob()], `${v4()}.png`, { type: 'image/png' });
      body.append('logo', file);
    }
    if (company) {
      updateCompany({ body, companyId: company.id })
        .unwrap()
        .then(() => message.success('Профиль компании обновлен'))
        .catch(() => message.error('Ошибка при обновлении профиля'));
    } else {
      if (!newLogo) return message.info('Загрузите логотип компании');
      await initCompany({ body })
        .unwrap()
        .then(() => message.success('Профиль компании создан'))
        .catch(() => message.error('Ошибка при обновлении профиля'));
    }
    await getMeThunk();
    nav('..');
  };

  return (
    <Form layout="vertical" onFinish={handleUpdate}>
      <Form.Item>
        <Row justify="center">
          <Badge
            count={<PlusOutlined onClick={() => openPhotoModal()} style={{ padding: '5px', backgroundColor: 'beige', borderRadius: '50%' }} />}
            offset={[-10, 90]}
          >
            <Avatar icon={<CameraOutlined style={{ color: 'black' }} />} src={newLogo || company?.logo} size={100} />
          </Badge>
        </Row>
      </Form.Item>
      <Form.Item name="title" label="Название организации" initialValue={company?.title} required rules={[requiredRule]}>
        <Input />
      </Form.Item>
      <Form.Item name="work_email" label="Почта:" initialValue={company?.work_email} required rules={[requiredRule, emailRule]}>
        <Input />
      </Form.Item>
      <Form.Item name="description" label="Описание:" required rules={[requiredRule]}>
        <div className="effect__border rounded shadow">
          <TextArea defaultValue={company?.description} style={{ resize: 'none' }} rows={4} className="component__input rounded" />
        </div>
      </Form.Item>
      <Form.Item>
        <Button htmlType="submit">{company ? 'Обновить' : 'Создать'}</Button>
        <Row justify="center">
          <BackButton />
        </Row>
      </Form.Item>
      {uploadPhotoModal}
    </Form>
  );
};

export default CompanyForm;
