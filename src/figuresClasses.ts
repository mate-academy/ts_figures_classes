type Shape = 'triangle' | 'circle' | 'rectangle';
type Color = 'red' | 'green' | 'blue';

export interface Figure {
  shape: Shape;
  color: Color;
  getArea(): number;
}

function roundDown(value: number): number {
  const precision = 100;
  const scaled = value * precision;
  const nearest = Math.round(scaled);
  // 0.29 * 100 is 28.999999999999996, so an exact hundredth is detected first
  const tolerance = Math.max(1, Math.abs(scaled)) * Number.EPSILON * 10;
  const isExactHundredth = Math.abs(scaled - nearest) <= tolerance;

  return (isExactHundredth ? nearest : Math.floor(scaled)) / precision;
}

export class Triangle implements Figure {
  readonly shape: Shape = 'triangle';

  constructor(
    public color: Color,
    public a: number,
    public b: number,
    public c: number,
  ) {
    const sides = [a, b, c];
    const longest = Math.max(...sides);
    const perimeter = a + b + c;

    if (sides.some((side) => side <= 0)) {
      throw new Error('All sides of a triangle must be greater than 0');
    }

    if (longest >= perimeter - longest) {
      throw new Error(`Sides ${a}, ${b} and ${c} can't form a triangle`);
    }
  }

  getArea(): number {
    const { a, b, c } = this;
    const half = (a + b + c) / 2;

    return roundDown(
      Math.sqrt(half * (half - a) * (half - b) * (half - c)),
    );
  }
}

export class Circle implements Figure {
  readonly shape: Shape = 'circle';

  constructor(
    public color: Color,
    public radius: number,
  ) {
    if (radius <= 0) {
      throw new Error('Radius of a circle must be greater than 0');
    }
  }

  getArea(): number {
    return roundDown(Math.PI * this.radius ** 2);
  }
}

export class Rectangle implements Figure {
  readonly shape: Shape = 'rectangle';

  constructor(
    public color: Color,
    public width: number,
    public height: number,
  ) {
    if (width <= 0 || height <= 0) {
      throw new Error('Width and height of a rectangle must be greater than 0');
    }
  }

  getArea(): number {
    return roundDown(this.width * this.height);
  }
}

export function getInfo(figure: Figure): string {
  return `A ${figure.color} ${figure.shape} - ${figure.getArea()}`;
}
