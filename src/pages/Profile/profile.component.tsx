import { AddCompanyLinkModal, ChangePasswordModal } from '../../components/Modals';
import { CloseOutlined, IdcardOutlined, MailOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';
import { Col, Image, Modal, Row, Typography, message } from 'antd';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDeleteCompanyLinkMutation, useGetCompanyQuery } from '../../store/apis/company.api';
import { Button } from '../../components';
import ContentWrapper from '../../components/ContentWrapper.component';
import React from 'react';
import { useAppSelector } from '../../hooks/useAppSelector';
import useAuth from '../../hooks/useAuth';
import useModal from '../../hooks/useModal';
import usePageTitle from '../../hooks/usePageTitle';

const clientBtns = [
  // {
  //   title: 'Специалисты',
  //   path: '/',
  // },
  {
    title: 'Редактировать профиль',
    path: 'edit',
  },
  {
    title: 'Зарегистрироваться \nкак специалист',
    path: '/sign-up?mode=company',
  },
];

const { Text } = Typography;

const alias: Record<string, string> = {
  vk: 'VK',
  wa: 'WhatsApp',
  tg: 'Telegram',
  instagram: 'Instagram',
  web: 'Веб-сайт',
};

export const ProfileLinkButton: React.FC<ILink & { companyId: number; onDelete?: boolean }> = ({ icon, id, link, title, onDelete, companyId }) => {
  const [deleteLink] = useDeleteCompanyLinkMutation();

  const onClick = () => {
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `Удалить ссылку ${title} [${link}]?`,
      okText: 'Да,удалить',
      cancelText: 'Нет, оставить',
      onOk: () => deleteLink({ companyId, linkId: id }).then(() => message.success('Ссылка удалена')),
    });
  };

  return (
    <div className="link_button">
      <Button target="_blank" href={link} m_b icon={<Image preview={false} src={icon} width="1.5rem" />}>
        <span style={{ marginLeft: '1rem' }}>{alias[title] ?? title}</span>
      </Button>
      {onDelete && <CloseOutlined className="link_button__delete" onClick={onClick} />}
    </div>
  );
};

const Profile: React.FC = () => {
  usePageTitle('Профиль');
  const { info, role } = useAppSelector((state) => state.client);
  const { logOut } = useAuth();
  const nav = useNavigate();

  if (!info) return <Navigate replace to=".." />;

  const { data: company } = useGetCompanyQuery({ companyId: String(info.company_id) }, { skip: !info.company_id });
  const isClient = role === 'client';
  const { name, surname, phone_number } = info;
  const [openCompanyLinkModal, addCompanyLinkModal] = useModal(AddCompanyLinkModal, {
    key: 'companyLinkModal',
    company_id: info.company_id,
  });

  const [openChangePasswordModal, addChangePasswordModal] = useModal(ChangePasswordModal, { key: 'changePasswordModal' });

  const handleLogout = () => {
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `Вы действительно хотите выйти?`,
      okText: 'Да, выйти',
      cancelText: 'Нет, остаться',
      onOk: async () => await logOut().then(() => nav(0)),
    });
  };

  return (
    <ContentWrapper title={role === 'company' ? 'Профиль компании' : `${name} ${surname}`} image={isClient ? info.avatar : company?.logo}>
      {isClient &&
        clientBtns.map(({ path, title }, i) => (
          <Button key={i} className="link" m_b onClick={() => nav(path)}>
            {title}
          </Button>
        ))}
      {role === 'company' && (
        <>
          <Row gutter={[0, 24]} justify="space-around" style={{ marginBottom: '3rem', width: '100%' }}>
            <Col xs={20} sm={10}>
              <Row justify="center" align="middle" style={{ flexDirection: 'column' }}>
                <Text style={{ marginBottom: '1rem', whiteSpace: 'nowrap' }}>Контактная информация</Text>
                <div className="effect__border rounded">
                  <div className="component__appointment_card rounded shadow">
                    <div className="appointment_card__row">
                      <IdcardOutlined />
                      <span className="appointment_card__row_text">{company?.title}</span>
                    </div>
                    <div className="appointment_card__row">
                      <UserOutlined />
                      <span className="appointment_card__row_text">{`${name} ${surname}`}</span>
                    </div>
                    <div className="appointment_card__row">
                      <PhoneOutlined />
                      <span className="appointment_card__row_text">{phone_number}</span>
                    </div>
                    <div className="appointment_card__row">
                      <MailOutlined />
                      <span className="appointment_card__row_text">{company?.work_email}</span>
                    </div>
                  </div>
                </div>
              </Row>
            </Col>
            {!!company?.links.length && (
              <Col xs={20} sm={10}>
                <Row justify="center" align="middle" style={{ flexDirection: 'column' }}>
                  <Text style={{ marginBottom: '1rem' }}>Ссылки</Text>
                  {company.links.map((item, i) => (
                    <ProfileLinkButton key={i} {...item} companyId={info.company_id} onDelete />
                  ))}
                </Row>
              </Col>
            )}
          </Row>
          <Button m_b onClick={() => nav('edit')}>
            Редактировать профиль
          </Button>
          <Button onClick={() => openCompanyLinkModal()} m_b>
            Добавить ссылку
          </Button>
          <Button m_b onClick={() => nav('/c/gallery')}>
            Галерея
          </Button>
          <Button className="link" onClick={() => openChangePasswordModal()} m_b>
            Сменить пароль
          </Button>
        </>
      )}
      <Button className="link" onClick={handleLogout}>
        Выйти
      </Button>
      {addCompanyLinkModal}
      {addChangePasswordModal}
    </ContentWrapper>
  );
};

export default Profile;
