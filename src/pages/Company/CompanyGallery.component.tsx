import { BackButton, Button, ContentWrapper, Gallery } from '../../components';
import React, { useState } from 'react';
import { Row, Upload, message } from 'antd';
import { useGetCompanyQuery, useUploadCompanyPhotoMutation } from '../../store/apis/company.api';
import { RcFile } from 'antd/lib/upload';
import { UploadOutlined } from '@ant-design/icons';
import { useAppSelector } from '../../hooks/useAppSelector';
import usePageTitle from '../../hooks/usePageTitle';

const isRcFile = (data: any): data is RcFile => 'lastModifiedDate' in data;

const acceptTypes = ['image/png', 'image/jpeg'];

const CompanyGallery: React.FC = () => {
  usePageTitle('Галерея');
  const { info } = useAppSelector((state) => state.client);
  const { data: company, isFetching } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const [files, setFiles] = useState<RcFile[]>([]);
  const isEmpty = files.length;
  const [uploadPhoto, { isLoading }] = useUploadCompanyPhotoMutation();

  const handleUpload = () => {
    if (!info?.company_id) return;
    const body = new FormData();
    files.forEach((file) => body.append('photo', file));
    uploadPhoto({ body, companyId: info.company_id })
      .unwrap()
      .then(() => {
        setFiles([]);
        message.success('Галерея обновлена');
      })
      .catch((error) => message.error('Ошибка при загрузке фотографий'));
  };

  return (
    <ContentWrapper image={company?.logo} title="Галерея компании" loading={isFetching}>
      <Gallery data={company?.gallery_photos ?? []} companyId={info?.company_id} />
      <Row justify="center" style={{ marginBottom: '1rem' }}>
        <Upload
          fileList={files}
          onRemove={(file) => setFiles((x) => x.filter((x) => x !== file))}
          accept={acceptTypes.join(',')}
          maxCount={10}
          multiple
          disabled={isLoading}
          customRequest={(options) => {
            const file = options.file;
            if (isRcFile(file) && acceptTypes.includes(file.type)) {
              setFiles((x) => [...x, file]);
              options.onSuccess?.(undefined);
            } else {
              message.error('Ошибка при загрузке файла');
            }
          }}
        >
          <Button icon={<UploadOutlined />} disabled={isLoading}>
            {isEmpty ? 'Добавить' : 'Выбрать'} файлы
          </Button>
        </Upload>
      </Row>
      <Row justify="center">
        <Button disabled={!isEmpty || isLoading} loading={isLoading} onClick={handleUpload}>
          Загрузить выбранное
        </Button>
      </Row>
      <Row justify="center">
        <BackButton />
      </Row>
    </ContentWrapper>
  );
};

export default CompanyGallery;
