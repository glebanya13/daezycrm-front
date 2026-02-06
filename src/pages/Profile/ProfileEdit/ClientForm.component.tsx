import { Avatar, Badge, Form, Row, message } from 'antd';
import { BackButton, Button, Input } from '../../../components';
import { PlusOutlined } from '@ant-design/icons';
import React from 'react';
import { UploadPhotoModal } from '../../../components/Modals';
import { requiredRule } from '../../../hooks/useRules';
import { useAppActions } from '../../../hooks/useAppActions';
import useModal from '../../../hooks/useModal';
import { useNavigate } from 'react-router-dom';
import { useUpdateUserInfoMutation } from '../../../store/apis/client.api';
import { v4 } from 'uuid';

const ClientForm: React.FC<IClientInfo> = (client) => {
  const [updateUserInfo] = useUpdateUserInfoMutation();
  const nav = useNavigate();
  const [openPhotoModal, uploadPhotoModal, newLogo] = useModal(UploadPhotoModal, { key: 'photoModal', title: 'Загрузите новое фото' });
  const { getMeThunk } = useAppActions();

  const isUpdateUserInfo = (data: any): data is IUpdateUserInfoBody => 'name' in data && 'surname' in data;

  const handleUpdate = async (data: any) => {
    if (!isUpdateUserInfo(data)) return;
    const body = new FormData();
    body.append('name', data.name);
    body.append('surname', data.surname);
    if (data.instagram) body.append('instagram', data.instagram);
    if (newLogo) body.append('avatar', new File([await (await fetch(newLogo)).blob()], `${v4()}.png`, { type: 'image/png' }));
    updateUserInfo(body)
      .unwrap()
      .then(async () => {
        await getMeThunk();
        message.success('Ваш профиль обновлен');
        nav('..');
      })
      .catch(() => message.error('Ошибка при обновлении профиля'));
  };

  return (
    <Form layout="vertical" onFinish={handleUpdate}>
      <Form.Item>
        <Row justify="center">
          <Badge
            count={<PlusOutlined onClick={() => openPhotoModal()} style={{ padding: '5px', backgroundColor: 'beige', borderRadius: '50%' }} />}
            offset={[-10, 90]}
          >
            <Avatar src={newLogo || client.avatar} size={100} />
          </Badge>
        </Row>
      </Form.Item>
      <Form.Item name="name" label="Имя" initialValue={client.name} rules={[requiredRule]}>
        <Input wrapperStyle={{ margin: 0 }} />
      </Form.Item>
      <Form.Item name="surname" label="Фамилия" initialValue={client.surname} rules={[requiredRule]}>
        <Input wrapperStyle={{ margin: 0 }} />
      </Form.Item>
      <Form.Item name="instagram" label="Ссылка Instagram" initialValue={client.instagram} style={{ marginBottom: '3rem' }}>
        <Input wrapperStyle={{ margin: 0 }} placeholder="https://instagram.com/" />
      </Form.Item>
      <Form.Item>
        <Button htmlType="submit">Обновить</Button>
        <Row justify="center">
          <BackButton />
        </Row>
      </Form.Item>
      {uploadPhotoModal}
    </Form>
  );
};

export default ClientForm;
