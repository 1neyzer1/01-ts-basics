interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
}

const product: Product = {
  id: 1,
  name: 'Wireless headphones',
  price: 2499,
  description: 'Noise-cancelling Bluetooth headphones',
};
