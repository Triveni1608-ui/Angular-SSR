import { createAction, props } from "@ngrx/store";

export const loadProduct = createAction("Product Load");
export const loadProductSuccess = createAction("Product Success", props<{products: any[]}>());
export const loadProductFailure = createAction("Product Failure", props<{error: string}>());