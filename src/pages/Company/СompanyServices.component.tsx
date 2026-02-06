import { BackButton, Button, ContentWrapper, SelectBranch, SelectService } from '../../components';
import { CreateServiceModal } from '../../components/Modals';
import React from 'react';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useGetCompanyQuery } from '../../store/apis/company.api';
import useModal from '../../hooks/useModal';
import usePageTitle from '../../hooks/usePageTitle';
import { useSearchParams } from 'react-router-dom';

const CompanyServices: React.FC = () => {
  usePageTitle('Услуги');
  const [searchParams, setSearchParams] = useSearchParams();
  const { info } = useAppSelector((state) => state.client);
  const { data, isFetching } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const branchId = Number(searchParams.get('branchId'));
  const [openServiceModal, createServiceModal] = useModal(CreateServiceModal, { key: 'serviceModal', branchId });

  return (
    <ContentWrapper title="Услуги организации" image={data?.logo} loading={isFetching}>
      {!!info?.company_id && (
        <SelectBranch companyId={String(info.company_id)} value={String(branchId)} onChange={(id) => setSearchParams({ branchId: id })} />
      )}
      {!isNaN(branchId) && (
        <>
          <SelectService isMultiple isEdit branchId={branchId} />
          <Button m_b onClick={() => openServiceModal()} wrapperStyle={{ marginTop: '1rem' }}>
            Создать услугу
          </Button>
          <BackButton />
        </>
      )}
      {createServiceModal}
    </ContentWrapper>
  );
};

export default CompanyServices;

/*
          <Grid cols={2} gap={[30, 120]} style={{ marginBottom: '2rem' }}>
            {services.services.map((item, i) => (
              <Col key={item.id}>
                <Row justify="center">
                  <ServiceCard wrapperStyle={{ margin: '0.5rem' }} item={item} onRemove={onRemove} canEdit branchId={Number(branchId)} />
                </Row>
              </Col>
            ))}
          </Grid> */
