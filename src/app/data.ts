export const COMPANY = {
  name: 'AURVEX GLOBAL',
  tagline: 'Your Trusted Partner for Electronic Components.',
  email: '', // add your business email here
  phones: ['9990898682', '9599659558'],
  whatsapp: '919990898682',
  address: 'B2 Basement, C-125, Sector 2, Noida – 201301',
};

export interface Product { id: number; name: string; category: string; spec: string; moq: string; image: string; }

const items: [string, string, string][] = [
  ['XLR Socket', 'Sockets', 'xlr-socket.jpg'],
  ['USB Jack', 'USB connectors', 'usb-jack.jpg'],
  ['Tact Switch', 'Switches', 'tact-switch.jpg'],
  ['Slide Voltage Selector Switch', 'Switches', 'slide-voltage-selector-switch.jpg'],
  ['Slide Switch', 'Switches', 'slide-switch.jpg'],
  ['Rotary Power Switch', 'Switches', 'rotary-power-switch.jpg'],
  ['Rocker Switch', 'Switches', 'rocker-switch.jpg'],
  ['Push Switch', 'Switches', 'push-switch.jpg'],
  ['Push Power Switch', 'Switches', 'push-power-switch.jpg'],
  ['Phone Jack 6.35 mm', 'Power jacks', 'phone-jack-6.35mm.jpg'],
  ['Phone Jack 2.5 / 3.5 mm', 'Power jacks', 'phone-jack-2.5-3.5mm.jpg'],
  ['Overload Protector', 'Protection components', 'overload-protector.jpg'],
  ['Mini Slide Switch', 'Switches', 'mini-slide-switch.jpg'],
  ['Micro Switch', 'Switches', 'micro-switch.jpg'],
  ['DIN Socket', 'Sockets', 'din-socket.jpg'],
  ['DC Power Socket', 'Sockets', 'dc-power-socket.jpg'],
  ['Custom Wiring Switch', 'Custom assemblies', 'custom-wiring-switch.jpg'],
  ['Custom Cable Assemblies', 'Custom assemblies', 'custom-cable-assemblies.jpg'],
  ['Connector', 'Connectors', 'connector.jpg'],
  ['AC Socket', 'Sockets', 'ac-socket.jpg'],
];

export const PRODUCTS: Product[] = items.map(([name, category, image], i) => ({
  id: i + 1, name, category, spec: 'Specifications shared on request', moq: 'On request',
  image: `products/${image}`,
}));

export const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

export const whatsappUrl = (text: string) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
