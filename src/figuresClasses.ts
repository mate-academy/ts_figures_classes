enum Shape {
  triangle = 'triangle',
  circle = 'circle',
  rectangle = 'rectangle',
}

type Color = 'red' | 'green' | 'blue';

export interface Figure {
  shape: Shape;
  color: Color;
  getArea: () => number;
}

function checkNegativeValues(...args: number[]): void {
  if (args.some((argument) => argument <= 0)) {
    throw new Error(
      'Invalid value of argument. All arguments must be positive numbers',
    );
  }
}

export class Triangle implements Figure {
  constructor(
    public color: Color,
    public a: number,
    public b: number,
    public c: number,
    readonly shape: Shape = Shape.triangle,
  ) {
    checkNegativeValues(this.a, this.b, this.c);

    if (
      Math.max(this.a, this.b, this.c) >=
      [this.a, this.b, this.c].reduce((prev, value) => prev + value, 0) -
        Math.max(this.a, this.b, this.c)
    ) {
      throw new Error(
        'The side value of triangle must be less then sum of other sides',
      );
    }
  }

  getArea(): number {
    const semiPerimeter: number = (this.a + this.b + this.c) / 2;

    return (
      Math.floor(
        Math.sqrt(
          semiPerimeter *
            (semiPerimeter - this.a) *
            (semiPerimeter - this.b) *
            (semiPerimeter - this.c),
        ) * 100,
      ) / 100
    );
  }
}

export class Circle implements Figure {
  constructor(
    public color: Color,
    public radius: number,
    readonly shape: Shape = Shape.circle,
  ) {
    checkNegativeValues(this.radius);
  }

  getArea(): number {
    return Math.floor(Math.PI * this.radius * this.radius * 100) / 100;
  }
}

export class Rectangle implements Figure {
  constructor(
    public color: Color,
    public width: number,
    public height: number,
    readonly shape: Shape = Shape.rectangle,
  ) {
    checkNegativeValues(this.width, this.height);
  }

  getArea(): number {
    return Number(Math.floor(this.width * this.height).toFixed(2));
  }
}

export function getInfo(figure: Figure): string {
  return `A ${figure.color} ${figure.shape} - ${figure.getArea()}`;
}
