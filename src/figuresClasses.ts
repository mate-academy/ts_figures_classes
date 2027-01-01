type Shape = 'triangle' | 'circle' | 'rectangle';
type Color = 'red' | 'green' | 'blue';

export interface Figure {
  shape: Shape;
  color: Color;
  getArea(): number;
}

/**
 * Rounds a positive number down to hundredths.
 *
 * Two parsed operands and one multiplication can each be off by at most half
 * an epsilon, so 0.7 * 0.7 gives 0.48999999999999994 instead of 0.49. Only
 * a gap of that size is treated as an error, any bigger gap is rounded down.
 */
function roundDown(value: number): number {
  const precision = 100;
  const hundredths = Math.round(value * precision);
  const nearest = hundredths / precision;
  const representationError = value * Number.EPSILON * 1.5;

  return nearest - value <= representationError
    ? nearest
    : (hundredths - 1) / precision;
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
