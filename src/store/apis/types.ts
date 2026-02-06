interface ICommonMutation<T> {
  body: T;
}

interface ICreateAppointmentMutation<T> extends ICommonMutation<T> {
  branchId: string;
}

interface IUpdateAppointmentMutation<T> extends ICommonMutation<T> {
  appointmentId: number;
}

interface IAddCompanyLinkMutation extends ICommonMutation<IAddCompanyLinkProps> {
  companyId: number;
}

interface ICreateCompanyBranchMutation extends ICommonMutation<ICreateCompanyBranchProps> {
  companyId: number;
}

interface ISendDesignRequestMutation extends ICommonMutation<ISendDesignRequestProps> {
  companyId: number;
}

interface ISendDesignRequestProps {
  name: string;
  phone_number: string;
}

interface ICommonError {
  message: string;
}

interface ISendCodeBody {
  phone_number: string;
}

interface IVerifyCodeBody {
  phone_number: string;
  code: string;
}

interface ICreateAppointmentBody {
  name: string;
  phone_number: string;
  employee_id: number;
  service_id: number;
  date: string;
  time: string;
}

type ILoginBody = ISendCodeBody;

interface ILoginByPasswordBody {
  phone_number: string;
  password: string;
}

interface ISignUpBody {
  phone_number: string;
  surname: string;
  name: string;
  is_client: boolean;
  password: string;
  // confirm_password?: string;
  // instagram?: string;
}

interface IChangePasswordBody {
  old_password: string;
  password: string;
  confirm_password: string;
}

interface IUpdateUserInfoBody {
  surname: string;
  name: string;
  instagram?: string;
}

interface IGetCompanyParams {
  companyId: string;
}
interface IGetCompanyBySlugParams {
  slug: string;
}

interface IGetCompanyBranchesParams {
  companyId: string;
}

interface IGetCompanyBranchParams {
  companyId: string;
  branchId: string;
}

interface IInitCompanyBody {
  body: FormData;
  // form: HTMLFormElement;
}

interface IUploadClientsProps {
  companyId: number;
  body: FormData;
}

interface IUploadPhotoProps {
  companyId: number;
  body: FormData;
}

interface IDeletePhotoProps {
  companyId: number;
  photoId: number;
}

interface IDownloadClientsProps {
  companyId: number;
}

interface ICreateEmployeeBody {
  body: FormData;
  branchId: number;
  // form: HTMLFormElement;
}

// interface IUpdateEmployeeBody {
//   name?: string;
//   discharge?: string;
//   service_ids?: number[];
//   schedule_id?: number;
//   photo?: string;
//   phone_number?: string;
//   email?: string;
// };

interface IUpdateEmployeeProps {
  body: FormData;
  employeeId: number;
  branchId: number;
}

interface IDeleteEmployeeProps {
  branchId: number;
  employeeId: number;
}

interface IUpdateCompanyBody {
  companyId: number;
  body: FormData;
  // form: HTMLFormElement;
}

interface IDeleteCompanyLinkProps {
  companyId: number;
  linkId: number
}

interface IDeleteCompanyBrunchProps {
  companyId: number;
  brunchId: number
}

interface IUpdateCompanyBrunchProps {
  companyId: number;
  brunchId: number
  body: Exclude<Partial<ICompanyBranch>, 'id'>;
}

interface IAddCompanyLinkProps {
  title: string;
  link: string;
}

interface ICreateCompanyBranchProps {
  name: string;
  surname: string;
  city: string;
  address: string;
  work_phone: string;
  phone_number: string;
  zone: string;
}

interface ISuccessAuthResponse {
  expiry: string;
  token: string;
}

interface IGetEmployeesParams {
  branchId: string;
  service_id?: string;
}

interface IGetServicesParams {
  branchId: number;
}

interface ICreateServiceBody {
  branchId: number;
  body: ICreateServiceProps[];
}

interface IDeleteServicesParams {
  branchId: number;
  serviceId: number;
}

interface ICreateServiceGroupParams {
  title: string;
  services: number[];
  branchId: number;
}

interface IUpdateServiceGroupParams {
  id: number;
  title: string;
  services: number[];
  branchId: number;
}

interface IDeleteServiceGroupParams {
  id: number;
  branchId: number;
}

interface ICreateSuperGroupParams {
  title: string;
  groups: number[];
  branchId: number;
}

interface IUpdateSuperGroupParams {
  id: number;
  title: string;
  groups: number[];
  branchId: number;
}

interface IDeleteSuperGroupParams {
  id: number;
  branchId: number;
}

interface IUpdateServicesParams {
  branchId: number;
  serviceId: number;
  body: IUpdateServicesBody;
}

interface IUpdateServicesBody {
  title: string;
  price_from: string;
  price_to: string;
  is_price_visible: boolean;
  duration: string;
  description?: string;
}

interface ICreateServiceProps {
  title: string;
  price_from: string;
  price_to: string;
  duration: string;
  is_price_visible: boolean;
  description?: string;
}

interface IGetEmployeeParams {
  branchId: string;
  employeeId: string;
}

interface IGetBrunchSchedulesParams {
  branchId: number;
}

interface IGetBrunchScheduleParams {
  branchId: number;
  scheduleId: string;
}

interface IGetAppointmentScheduleParams {
  branchId: string;
  scheduleId: string;
}

interface IGetAvailableTimesProps {
  branchId: string;
  employeeId: string;
  serviceId: string;
  date: dayjs.Dayjs;
}

interface ICreateScheduleProps {
  start_time: string;
  end_time: string;
  months: string;
  months_shift: number;
  week_days: string;
  times_shift: string;
  start_rest?: string;
  end_rest?: string;
}

interface ICreateScheduleBody {
  body: ICreateScheduleProps;
  branchId: number;
}

interface IUpdateScheduleBody {
  scheduleId: number;
  body: ICreateScheduleProps;
  branchId: number;
}

interface IGetBranchAppointmentsProps {
  branchId: number;
  date?: dayjs.Dayjs;
}

interface IGetUserAppointmentProps {
  appointmentId: number;
}

interface IDeleteAppointmentProps {
  branchId: number;
  appointmentId: number;
}

interface ISetFinalPriceProps {
  branchId: number;
  appointmentId: number;
  final_price: string;
}

interface ISetUserUnvisitedProps {
  branchId: number;
  appointmentId: number;
}

interface INotification {
  id: number;
  title: string;
  text: string;
  type: string;
  date: string;
  additional: string;
}

interface INotifications {
  count: number;
  next: string | null;
  previous: string | null;
  results: INotification[];
}

interface IRestorePasswordProps {
  phone_number: string;
  password: string;
}