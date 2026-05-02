import mongoose from 'mongoose';
import { IOptions, QueryResult } from '../paginate/paginate';
import { IProduct, IProductDoc } from './product.interfaces';
import Product from './product.model';
import { ApiError } from '../errors';
import httpStatus from 'http-status';

/**
 * Create a product
 * @param {IProduct} productBody
 * @returns {Promise<IProductDoc>}
 */
export const createProduct = async (productBody: IProduct): Promise<IProductDoc> => {
  return Product.create(productBody);
};

/**
 * Query for products
 * @param {Record<string, any>} filter - Mongo filter
 * @param {IOptions} options - Query options
 * @returns {Promise<QueryResult>}
 */
export const queryProducts = async (filter: Record<string, any>, options: IOptions): Promise<QueryResult> => {
  const products = await Product.paginate(filter, options);
  return products;
};

/**
 * Get product by id
 * @param {mongoose.Types.ObjectId} id
 * @returns {Promise<IProductDoc | null>}
 */
export const getProductById = async (id: mongoose.Types.ObjectId): Promise<IProductDoc | null> => Product.findById(id);

/**
 * Update product by id
 * @param {mongoose.Types.ObjectId} id
 * @param {IProduct} updateBody
 * @returns {Promise<IProductDoc | null>}
 */
export const updateProductById = async (id: mongoose.Types.ObjectId, updateBody: IProduct): Promise<IProductDoc | null> => {
  const product = await getProductById(id);
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Product not found');
  }
  Object.assign(product, updateBody);
  await product.save();
  return product;
};

/**
 * Delete product by id
 * @param {mongoose.Types.ObjectId} id
 * @returns {Promise<IProductDoc | null>}
 */
export const deleteProductById = async (id: mongoose.Types.ObjectId): Promise<IProductDoc | null> => {
  const product = await getProductById(id);
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Product not found');
  }
  await product.deleteOne();
  return product;
};
