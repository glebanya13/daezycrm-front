const useService = () => {

  const getServicePrice = ({ price_from_field, price_to_field }: IService): string | null => {
    if (!price_from_field || !price_to_field) return null;
    return (price_from_field === price_to_field ? price_from_field : `${price_from_field} Р- ${price_to_field}`) + ' Р';
  };

  return { getServicePrice };

};

export default useService;