// Template Data 
const customers = [
  {
    customer_id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '1234567890'
  },
  {
    customer_id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '0987654321'
  }
];

const invoices = [
  {
    customer_id: customers[0].customer_id,
    amount: 200000,
    status: 'paid',
    date: '2022-01-01'
  },
  {
    customer_id: customers[1].customer_id,
    amount: 100000,
    status: 'unpaid',
    date: '2022-02-01'
  }
]