import { Col, Modal, Row } from 'antd';
import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import AvatarEdit from 'react-avatar-edit';
import { Button } from '..';
import React from 'react';
import { isMobile } from 'react-device-detect';

interface IUploadPhotoModalProps extends CommonComponentProps {
  title: string;
}

const UploadPhotoModal: React.FC<CommonModalProps<IUploadPhotoModalProps, string | undefined>> = ({ onSubmit, props, ...modalProps }) => {
  const onCancel = () => {
    onSubmit(undefined);
    modalProps.onCancel?.({} as any);
  };

  return (
    <Modal {...modalProps} footer={<></>} title={props.title} okButtonProps={{ type: 'primary' }}>
      <Row justify="center">
        <AvatarEdit width={isMobile ? 300 : 500} height={isMobile ? 200 : 350} onCrop={onSubmit} label="Выбрать фото" />
      </Row>
      <Row justify="space-around" style={{ marginTop: '1rem' }}>
        <Col span={10}>
          <Button onClick={onCancel} wrapperStyle={{ width: 'unset' }} style={{ minWidth: '100%', width: '100%' }}>
            Сбросить
          </Button>
        </Col>
        <Col span={10}>
          <Button onClick={() => modalProps.onCancel?.({} as any)} wrapperStyle={{ width: 'unset' }} style={{ minWidth: '100%', width: '100%' }}>
            Применить
          </Button>
        </Col>
      </Row>
    </Modal>
  );
};

export default UploadPhotoModal;
