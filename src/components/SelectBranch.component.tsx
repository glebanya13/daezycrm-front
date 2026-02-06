import { Space, Typography } from 'antd';
import { Button } from '.';
import React from 'react';
import Select from './Select.component';
import dayjs from 'dayjs';
import { useGetCompanyQuery } from '../store/apis/company.api';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;

interface ISelectBranchProps {
  companyId: string;
  value?: string;
  onChange(id: string): void;
}

const SelectBranch: React.FC<ISelectBranchProps> = ({ companyId, value, onChange }) => {
  const { data, isFetching } = useGetCompanyQuery({ companyId });
  const branches = data?.branches;
  const nav = useNavigate();

  return (
    <Space style={{ marginBottom: '2rem' }} direction="vertical">
      <Text>{branches?.length ? 'Выберите филиал' : 'В вашей компании нет филиалов'}</Text>
      {!!branches?.length ? (
        <Select
          loading={isFetching}
          defaultActiveFirstOption
          value={value}
          onChange={onChange}
          options={branches.map((item) => ({
            label: `${item.city} ${item.address}`,
            value: String(item.id),
            disabled: dayjs(item.expiration_date).isBefore(dayjs(), 'd'),
          }))}
        />
      ) : (
        <Button onClick={() => nav('/c/branches/create')}>Создать филиал</Button>
      )}
    </Space>
  );
};

export default SelectBranch;
