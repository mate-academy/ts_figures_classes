enum Shape {
  Triangle = 'triangle',
  Circle = 'circle',
  Rectangle = 'rectangle',
}

type Color = 'blue' | 'red' | 'green';

export interface Figure {
  shape: Shape;
  color: Color;
  getArea(): number;
}

export class Triangle implements Figure {
  constructor(
    public color: Color,
    public a: number,
    public b: number,
    public c: number,
  ) {
    if (a <= 0 || b <= 0 || c <= 0) {
      throw new Error(
        'Cannot create a triangle with non-positive side lengths!',
      );
    }

    const longestSide = Math.max(a, b, c);
    const remainingSidesTotal = a + b + c - longestSide;

    if (longestSide >= remainingSidesTotal) {
      throw new Error('Given sides lengths cannot form triangle together!');
    }
  }

  shape: Shape = Shape.Triangle;

  getArea(): number {
    const p = 0.5 * (this.a + this.b + this.c);

    return (
      Math.floor(
        Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c)) * 100,
      ) / 100
    );
  }
}

export class Circle implements Figure {
  constructor(
    public color: Color,
    public radius: number,
  ) {
    if (radius <= 0) {
      throw new Error(
        'Cannot create a circle with non-positive radius lengths!',
      );
    }
  }

  shape: Shape = Shape.Circle;

  getArea(): number {
    return Math.floor(Math.PI * this.radius ** 2 * 100) / 100;
  }
}

export class Rectangle implements Figure {
  constructor(
    public color: Color,
    public width: number,
    public height: number,
  ) {
    if (width <= 0 || height <= 0) {
      throw new Error(
        'Cannot create a rectangle with non-positive sides lengths!',
      );
    }
  }

  shape: Shape = Shape.Rectangle;

  getArea(): number {
    return Math.floor(this.width * this.height * 100) / 100;
  }
}

export function getInfo(figure: Figure): string {
  return `A ${figure.color} ${figure.shape} - ${figure.getArea()}`;
}
