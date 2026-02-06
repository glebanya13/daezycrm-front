import { BackButton, Button } from '../../../components';
import { Link, useNavigate } from 'react-router-dom';
import { Modal, message } from 'antd';
import { useDeleteCompanyBranchMutation, useGetCompanyQuery } from '../../../store/apis/company.api';
import { CloseOutlined } from '@ant-design/icons';
import ContentWrapper from '../../../components/ContentWrapper.component';
import React from 'react';
import dayjs from 'dayjs';
import { useAppSelector } from '../../../hooks/useAppSelector';
import usePageTitle from '../../../hooks/usePageTitle';

const CompanyBranches: React.FC = () => {
  usePageTitle('Филиалы');
  const { info } = useAppSelector((state) => state.client);
  const { data } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const [deleteBrunch] = useDeleteCompanyBranchMutation();
  const nav = useNavigate();

  return (
    <ContentWrapper title="Филиалы организации" image={data?.logo}>
      {data?.branches.map((item, i) => (
        <div key={i} className="link_button">
          <Button
            m_b
            disabled={dayjs(item.expiration_date).isBefore(dayjs(), 'd')}
            onClick={() => nav(`create?branchId=${item.id}`)}
          >{`${item.city} ${item.address}`}</Button>
          <CloseOutlined
            className="link_button__delete"
            onClick={() =>
              Modal.confirm({
                title: 'Подтвердите действие',
                content: `Удалить филиал ${item.city} ${item.address}?`,
                okText: 'Да,удалить',
                cancelText: 'Нет, оставить',
                onOk: () => deleteBrunch({ companyId: info!.company_id, brunchId: item.id }).then(() => message.success('Филиал удален')),
              })
            }
          />
        </div>
      ))}
      <Button wrapperStyle={{ marginTop: '1rem' }} onClick={() => nav('create')}>
        Добавить
      </Button>
      <BackButton />
    </ContentWrapper>
  );
};

export default CompanyBranches;
