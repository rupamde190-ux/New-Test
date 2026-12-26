// All test data for purpl-BD-PR-PO-Supplier.spec.ts
// Change values here, not in the test file.

const BASE_URL = 'https://dev.purplrp.com/#';

export const URLS = {
  login: `${BASE_URL}/login`,
  prList: `${BASE_URL}/main/procure/transaction/purchases-requisition/list`,
  autoCreatePo: `${BASE_URL}/main/procure/transaction/create-rfq-po/list`,
  poList: `${BASE_URL}/main/procure/transaction/purchase-order/list`,
  apInvoiceList: `${BASE_URL}/main/finance/payable/ap-invoice/list`,
};

// Remove these before sending this file to anyone
export const LOGIN = {
  email: 'rupamde190+OPEN@gmail.com',
  password: 'A0F909F07',
};

// Used on both the PR page and the invoice upload
export const BUSINESS_UNIT = 'IAVL BioGas OU';

export const PR = {
  day: '25',
  department: 'Head Office',
  location: 'Mumbai',
  type: 'Internal',
  priority: 'Medium',
};

// To add more rows, just add another line to this list
// quantity, rate, day = PR page | subInventory, receiveQty = GRN page
export const ITEMS = [
  { name: 'CON-SNT-N9KC96-Cisco Nexus', quantity: '500', rate: '5', day: '29', subInventory: 'Raw Materials', receiveQty: '500' },
  { name: 'CON-SNT-N9KC931-Nexus 9300', quantity: '500', rate: '5', day: '29', subInventory: 'Raw Materials', receiveQty: '500' },
];

export const PO = {
  day: '26',
  supplier: 'Hindustan Copper LTD',
};

export const GRN = {
  day: '27',
  vehicleNumber: 'WB 1234',
  ewayBillNumber: '5678',
  modeOfTransport: 'Road',
};

export const INVOICE = {
  file: 'C:/Work/error ss/Work/Supplier attactment/DTG Ltd.pdf',
  poNumber: 'PO/10150/26-',
  invoiceNumber: '125333',
};

export const PAYMENT = {
  mode: 'Net Banking',
  bankAccount: 'SBOI-CUR6475',
  bankReference: '523665236',
  amount: '5900',
};
