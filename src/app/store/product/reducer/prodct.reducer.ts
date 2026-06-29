import { createReducer, on, State } from "@ngrx/store";
import { initialState } from "../models/product.state";
import * as ProductActions
from '../actions/product.actions';

export const productReducer = createReducer(initialState, 
    on(ProductActions.loadProduct, (state: any) => ({
        ...state,
        loading: true
    })),

    on(ProductActions.loadProductSuccess , (state, {products}) => ({
        ...state,
        loading: false,
        products
    })),

    on(ProductActions.loadProductFailure, (state, {error}) => ({
        ...state,
        loading: false,
        error
    }))
)