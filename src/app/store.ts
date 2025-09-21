import { signalStore, withState } from '@ngrx/signals';

export const AppStore = signalStore(
  withState({
    count: 0,
  })
);