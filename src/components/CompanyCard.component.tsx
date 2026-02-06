import { Avatar, Typography } from 'antd';
import React from 'react';
import { StopOutlined } from '@ant-design/icons';
import cn from 'classnames';
import { isMobile } from 'react-device-detect';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;
const size = isMobile ? 85 : 100;
const className = cn('component__master_card', 'rounded', 'shadow', 'hoverable', { mobile: isMobile });
const avatarStyle: React.CSSProperties = { aspectRatio: '1/1', minWidth: size };
const textStyle: React.CSSProperties = { whiteSpace: 'pre-wrap' };

const CompanyCard: React.FC<ICompany> = ({ title, logo, slug }) => {
  const nav = useNavigate();

  return (
    <div className="effect__border rounded">
      <div className={className} onClick={() => nav(`/company/${slug}`)}>
        <Avatar style={avatarStyle} icon={<StopOutlined />} src={logo} size={size} />
        <Text style={textStyle}>{title}</Text>
      </div>
    </div>
  );
};

export default CompanyCard;
