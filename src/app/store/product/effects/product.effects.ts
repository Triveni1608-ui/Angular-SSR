import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { Product } from '../../../services/product';
import { loadProduct, loadProductFailure, loadProductSuccess } from '../actions/product.actions';

export const loadProductsEffect = createEffect(
  (actions$ = inject(Actions), productService = inject(Product)) =>
    actions$.pipe(
      ofType(loadProduct),
      switchMap(() =>
        productService.getProducts().pipe(
          map((products) => loadProductSuccess({ products })),
          catchError((error) => of(loadProductFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);

export const ProductEffects = {
  loadProducts: loadProductsEffect,
};
