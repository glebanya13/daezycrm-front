import { BackButton, Button } from '../../components';
import { Col, Image, Row, Typography, Upload, message } from 'antd';
import React, { useRef, useState } from 'react';
import { useLazyGetClientsQuery, useUploadClientsMutation } from '../../store/apis/company.api';
import ContentWrapper from '../../components/ContentWrapper.component';
import { RcFile } from 'antd/lib/upload';
import { UploadOutlined } from '@ant-design/icons';
import baseExample from '../../assets/baseExample.png';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useNavigate } from 'react-router-dom';

const { Paragraph, Text } = Typography;

const isRcFile = (data: any): data is RcFile => 'lastModifiedDate' in data;

const acceptTypes = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

const CompanyCustomerBase: React.FC = () => {
  const [file, setFile] = useState<RcFile>();
  const [uploadClients, { isLoading: isUploading }] = useUploadClientsMutation();
  const [downloadClients] = useLazyGetClientsQuery();
  const { info } = useAppSelector((store) => store.client);

  const handleUpload = async () => {
    if (!file || !info?.company_id) return;
    const body = new FormData();
    body.append('table', file);
    uploadClients({ body, companyId: info.company_id })
      .unwrap()
      .then(() => {
        message.success('База клиентов успешно загружена');
        setFile(undefined);
      })
      .catch(() => message.error('Ошибка при загрузке базы клиентов'));
  };

  const handleDownload = async () => {
    if (!info?.company_id) return;
    const res = await downloadClients({ companyId: info.company_id })
      .unwrap()
      .catch(() => message.error('Ошибка при загрузке файла с сервера'));
    if (!res) return;
    const fileUrl = URL.createObjectURL(res);
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'table.xlsx';
    link.click();
  };

  return (
    <ContentWrapper title="База клиентов">
      <Row style={{ maxWidth: '80vw', marginBottom: '1rem' }} justify="space-around" align="middle">
        <Col xs={20} md={10}>
          <Paragraph>Для загрузки необходим файл формата excel с одним листом, в котором первая строка - названия столбцов.</Paragraph>
          <Paragraph>
            Всего в таблице 3 столбца:
            <ul>
              <li>имя, фамилия номер телефона (должен начинаться с +7).</li>
              <li>фамилия</li>
              <li>номер телефона (должен начинаться с +7)</li>
            </ul>
          </Paragraph>
          <Paragraph>После загрузки файла, заполненные клиенты смогут войти в свой профиль по номеру телефона</Paragraph>
        </Col>
        <Col xs={20} md={10} style={{ padding: '1rem', background: 'linear-gradient(90deg, #fe8a00 0%, #f93c00 100%)', borderRadius: '10px' }}>
          <Image src={baseExample} />
        </Col>
      </Row>
      <Upload
        fileList={file ? [file] : []}
        onRemove={() => setFile(undefined)}
        accept={acceptTypes.join(',')}
        maxCount={1}
        customRequest={(options) => {
          if (isRcFile(options.file) && acceptTypes.includes(options.file.type)) {
            setFile(options.file);
            options.onSuccess?.(undefined);
          } else {
            setFile(undefined);
            message.error('Неверный тип файла');
          }
        }}
      >
        <Button m_b disabled={isUploading} icon={<UploadOutlined />}>
          Выбрать файл
        </Button>
      </Upload>
      <Button m_b disabled={!file || isUploading} loading={isUploading} onClick={handleUpload}>
        Загрузить базу
      </Button>
      <Text style={{ marginBottom: '1rem' }}>Или</Text>
      <Button m_b onClick={handleDownload}>
        Выгрузить базу
      </Button>
      <BackButton />
    </ContentWrapper>
  );
};

export default CompanyCustomerBase;
