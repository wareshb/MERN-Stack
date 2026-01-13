
// productpage1
import React from 'react';
import Products from './product';
import { products1 } from './data';

const ProductPage1 = () => {
    return <Products productList={products1} title="Products 1" />;
};

export default ProductPage1;
