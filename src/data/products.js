// The five Nostro formats, in the order they appear on the turntable.
// `id` matches the key the 3D scene switches on.

export const PRODUCTS = [
  {
    id: '750ml',
    tag: 'Table bottle',
    name: '750 ml glass',
    thumb: '/imgs/design/sku-750ml.png',
    label: '750 ml',
    alt: 'Nostro pomace olive oil blend, 750 ml glass bottle',
    blurb:
      'The size that lives next to the hob. Small enough to finish before it ages, heavy enough to pour cleanly.',
    specs: [
      ['Volume', '750 ml · 25.4 fl oz'],
      ['Container', 'Green glass'],
      ['Best for', 'Seasoning, table'],
      ['Channel', 'Retail shelf'],
    ],
  },
  {
    id: 'liter',
    tag: 'Everyday bottle',
    name: '1 litre glass',
    thumb: '/imgs/design/sku-1l.png',
    label: '1 L bottle',
    alt: 'Nostro pomace olive oil blend, 1 litre glass bottle',
    blurb:
      'The core line. One bottle covers a week of frying, roasting and finishing in most households.',
    specs: [
      ['Volume', '1 L · 33.8 fl oz'],
      ['Container', 'Green glass'],
      ['Best for', 'Daily cooking'],
      ['Channel', 'Retail shelf'],
    ],
  },
  {
    id: '1literTin',
    tag: 'Light-proof tin',
    name: '1 litre tin',
    thumb: '/imgs/design/sku-1l-tin.png',
    label: '1 L tin',
    alt: 'Nostro pomace olive oil blend, 1 litre tin',
    blurb:
      'Tinplate keeps daylight off the oil, which is what actually ages it. The same litre, kept fresher for longer.',
    specs: [
      ['Volume', '1 L · 33.8 fl oz'],
      ['Container', 'Tinplate'],
      ['Best for', 'Storage, gifting'],
      ['Channel', 'Retail, export'],
    ],
  },
  {
    id: '5l',
    tag: 'Kitchen jug',
    name: '5 litre bottle',
    thumb: '/imgs/design/sku-5l.png',
    label: '5 L bottle',
    alt: 'Nostro pomace olive oil blend, 5 litre bottle',
    blurb:
      'A handled PET jug for back-of-house. Ribbed body, wide neck, made to be lifted and poured one-handed.',
    specs: [
      ['Volume', '5 L · 169 fl oz'],
      ['Container', 'PET, handled'],
      ['Best for', 'Frying, volume'],
      ['Channel', 'Foodservice'],
    ],
  },
  {
    id: '5literTin',
    tag: 'Catering tin',
    name: '5 litre tin',
    thumb: '/imgs/design/sku-5l-tin.png',
    label: '5 L tin',
    alt: 'Nostro pomace olive oil blend, 5 litre tin',
    blurb:
      'The wholesale format. Square footprint stacks on a pallet, and the tin shrugs off a stockroom with a window.',
    specs: [
      ['Volume', '5 L · 169 fl oz'],
      ['Container', 'Tinplate'],
      ['Best for', 'Catering, bulk'],
      ['Channel', 'Wholesale'],
    ],
  },
]

export const DEFAULT_SKU = 1 // 1 litre glass
