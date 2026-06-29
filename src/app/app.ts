import { AsyncPipe, isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  makeStateKey,
  signal,
  TransferState,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from './services/product';
import { loadProduct } from './store/product/actions/product.actions';
import { selectLoading, selectProducts } from './store/product/selector/product.selector';

const PRODUCTS_KEY = makeStateKey<any[]>('products');

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('angular-ssr-demo');

  products$: Observable<any[]>;
  loading$: Observable<boolean>;
  products: any[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private productService: Product,
    private transferState: TransferState,
    private store: Store,
  ) {
    this.products$ = this.store.select(selectProducts);
    this.loading$ = this.store.select(selectLoading);

    if (isPlatformBrowser(this.platformId)) {
      console.log(localStorage.getItem('user'));
    }
  }

  ngOnInit(): void {
    if (this.transferState.hasKey(PRODUCTS_KEY)) {
      this.products = this.transferState.get(PRODUCTS_KEY, []);
      this.transferState.remove(PRODUCTS_KEY);
      return;
    }

    this.productService.getProducts().subscribe((products) => {
      this.products = products;

      if (isPlatformServer(this.platformId)) {
        this.transferState.set(PRODUCTS_KEY, this.products);
      }
    });
  }

  loadProducts(): void {
    this.store.dispatch(loadProduct());
  }
}
