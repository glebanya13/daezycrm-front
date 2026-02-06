import { BackButton, Button, SelectService } from '../../components';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ContentWrapper from '../../components/ContentWrapper.component';
import NotFound from '../NotFount.page';

const BranchServices: React.FC = () => {
  const { branchId } = useParams();
  const [serviceId, setServiceId] = useState<number>();
  const nav = useNavigate();

  if (!branchId) return <NotFound />;
  return (
    <ContentWrapper title="Выберите услугу">
      <SelectService branchId={Number(branchId)} onSelect={([id]) => setServiceId(id)} />
      <Button wrapperStyle={{ marginTop: '1rem' }} disabled={!serviceId} onClick={() => nav(`../${branchId}/employees?service_id=${serviceId}`)}>
        Далее
      </Button>
      <BackButton />
    </ContentWrapper>
  );
};

export default BranchServices;
