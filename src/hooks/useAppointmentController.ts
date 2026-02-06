import dayjs from "dayjs";
import { useAppActions } from "./useAppActions";
import { useAppSelector } from "./useAppSelector";
import { useState } from "react";


const steps: AppointmentStep[] = ['service', 'date', 'time', 'confirm'];

const useAppointmentController = (defStep?: AppointmentStep) => {

  const { appointment: data, token, role } = useAppSelector(state => state.client);
  const { updateAppointment, resetAppointment: reset } = useAppActions();
  const [step, setStep] = useState<AppointmentStep>(defStep || 'service');

  const saveStepData = (value: dayjs.Dayjs | IService | string) => {
    if (step === 'confirm') return;
    updateAppointment({ key: step, value });
  };

  const saveService = (service: IService) => {
    updateAppointment({ key: 'service', value: service });
    const nextIndex = steps.indexOf(step) + 1;
    setStep(steps[nextIndex]);
  };

  const resetAppointment = () => {
    if (!token) return;
    setStep('service');
    reset();
  };

  const goNext = () => {
    if (step === 'confirm' || !data[step]) return;
    const nextIndex = steps.indexOf(step) + 1;
    setStep(steps[nextIndex]);
  };

  const goPrev = () => {
    const nextIndex = steps.indexOf(step) - 1;
    setStep(steps[nextIndex]);
  };

  return { step, data, saveService, saveStepData, goPrev, goNext, isAuth: !!token, resetAppointment, isCompany: role === 'company' };

};


export default useAppointmentController;