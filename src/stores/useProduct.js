import { create } from 'zustand'
import { DEFAULT_SKU, PRODUCTS } from '../data/products'

export default create((set) => ({
  /** Index into PRODUCTS — the turntable position. */
  index: DEFAULT_SKU,
  /** The active format's id, which the 3D scene switches on. */
  product: PRODUCTS[DEFAULT_SKU].id,

  setIndex: (index) =>
    set(() => {
      const next = ((index % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length
      return { index: next, product: PRODUCTS[next].id }
    }),

  step: (delta) =>
    set((state) => {
      const next =
        ((state.index + delta) % PRODUCTS.length + PRODUCTS.length) % PRODUCTS.length
      return { index: next, product: PRODUCTS[next].id }
    }),
}))
