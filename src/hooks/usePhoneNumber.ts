import parsePhoneNumber, { CountryCode } from 'libphonenumber-js';

const countryCode: CountryCode = 'RU';

const usePhoneNumber = () => {
  const validate = (phone_number: string) => parsePhoneNumber(phone_number, countryCode)?.number.toString();

  const isPossibleAndValid = (phone_number: string) => {
    const phone = parsePhoneNumber(phone_number, countryCode);
    return phone?.isPossible && phone.isValid();
  };

  const asNationalFormat = (phone_number: string) => parsePhoneNumber(phone_number, countryCode)?.formatNational();

  return { validate, isPossibleAndValid, asNationalFormat };
};

export default usePhoneNumber;