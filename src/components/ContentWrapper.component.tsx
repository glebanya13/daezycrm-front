import { Avatar, Row, Typography } from 'antd';
import Loading from './Loading.component';
import React from 'react';
import cn from 'classnames';
import { isMobile } from 'react-device-detect';

const { Title, Text } = Typography;

interface IContentWrapperProps {
  title: React.ReactNode;
  subTitle?: React.ReactNode;
  image?: string;
  children?: React.ReactNode;
  loading?: boolean;
}

const ContentWrapper: React.FC<IContentWrapperProps> = ({ title, image, children, loading, subTitle }) => {
  return (
    <>
      {!!image && (
        <Row style={{ marginTop: '2rem' }}>
          <Avatar src={image} size={isMobile ? 100 : 120} />
        </Row>
      )}
      <Title
        className={cn('component__page_title', { has_subtitle: !!subTitle }, { mobile_title: isMobile })}
        style={!image ? { marginTop: '4rem' } : {}}
      >
        {title}
      </Title>
      {subTitle && <Text className="component__page_subtitle">{subTitle}</Text>}
      {loading ? <Loading /> : children}
    </>
  );
};

export default ContentWrapper;
