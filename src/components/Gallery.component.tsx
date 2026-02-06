import { CloseOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Col, Image, Modal, Row, Typography, message } from 'antd';
import React, { useState } from 'react';
import { isMobile } from 'react-device-detect';
import { useDeleteCompanyPhotoMutation } from '../store/apis/company.api';

interface IGalleryProps {
  data: IPhoto[];
  companyId?: number;
}

const { Text } = Typography;

function swap<T>(array: T[], offset: number, count: number): T[] {
  const res = array.slice(offset, offset + count);
  if (res.length === count) return res;
  return [...res, ...array.slice(0, 3 - res.length)];
}

const Gallery: React.FC<IGalleryProps> = ({ data, companyId }) => {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [deletePhoto] = useDeleteCompanyPhotoMutation();

  const onDelete = (id: number) => {
    if (!companyId) return;
    Modal.confirm({
      title: 'Подтвердите действие',
      content: 'Вы действительно хотите удалить изображение?',
      okText: 'Да, удалить',
      cancelText: 'Нет, оставить',
      onOk: async () =>
        deletePhoto({ companyId, photoId: id })
          .unwrap()
          .then(() => message.success('Изображение удалено'))
          .catch(() => message.error('Ошибка при удалении изображения')),
    });
  };

  if (!data.length) return <Text style={{ marginBottom: '2rem' }}>Фотографий нет</Text>;
  const photos = swap(data, galleryIndex, Math.min(isMobile ? 1 : 3, data.length));
  const canMove = data.length > photos.length;

  return (
    <Row
      style={{ maxWidth: canMove ? 900 : 800, marginBottom: '50px' }}
      justify={!canMove && photos.length === 1 ? 'center' : 'space-between'}
      align="middle"
    >
      {canMove && (
        <Col>
          <LeftOutlined className="gallery_control" onClick={() => setGalleryIndex((i) => (i === 0 ? data.length - 1 : i - 1))} />
        </Col>
      )}
      <Image.PreviewGroup>
        {photos.map((item, i) => (
          <Col span={24 / (photos.length + 1)} key={i}>
            <Row justify="center">
              <div
                className="effect__border rounded shadow"
                style={{ margin: 0, maxWidth: 285, width: 285, userSelect: 'none', position: 'relative' }}
              >
                <Image
                  rootClassName="component__gallery_image"
                  preview={{ mask: 'Посмотреть', maskClassName: 'rounded' }}
                  onError={(e) => console.log(e)}
                  className="rounded"
                  src={item.photo}
                />
                {!!companyId && (
                  <CloseOutlined
                    onClick={() => onDelete(item.id)}
                    className="link_button__delete"
                    style={{ position: 'absolute', bottom: -40, top: 'unset', left: '50%', transform: 'translate(-50%, 0)' }}
                  />
                )}
              </div>
            </Row>
          </Col>
        ))}
      </Image.PreviewGroup>
      {canMove && (
        <Col>
          <RightOutlined className="gallery_control" onClick={() => setGalleryIndex((i) => (i === data.length - 1 ? 0 : i + 1))} />
        </Col>
      )}
    </Row>
  );
};

export default Gallery;
