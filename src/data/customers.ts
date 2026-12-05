export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const defaultCustomer: Customer = {
  firstName: 'Jana',
  lastName: 'Testerová',
  postalCode: '04001',
};
