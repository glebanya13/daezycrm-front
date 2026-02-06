import React from 'react';
import cn from 'classnames';
import dayjs from 'dayjs';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';

const BranchCard: React.FC<ICompanyBranch & { serviceFirst: boolean }> = ({ id, address, city, expiration_date, serviceFirst }) => {
  const nav = useNavigate();
  const isDisabled = dayjs(expiration_date).isBefore(dayjs(), 'd');
  const onClick = isDisabled ? () => message.info('Филиал недоступен') : () => nav(serviceFirst ? `${id}/services` : `${id}/employees`);

  return (
    <div className={cn('effect__border', 'rounded', 'shadow', { disabled: isDisabled })}>
      <div className={cn('component__branch_card', 'rounded', isDisabled ? 'branch_card__disabled' : 'hoverable')} onClick={onClick}>
        <span>{city}</span>
        <span>{address}</span>
        {isDisabled && <span style={{ fontSize: '1rem' }}>(Филиал недоступен)</span>}
      </div>
    </div>
  );
};

export default BranchCard;
