export interface Figure {
  shape: 'triangle' | 'circle' | 'rectangle';
  color: 'red' | 'green' | 'blue';
  getArea(): number;
}

export class Triangle implements Figure {
  readonly shape = 'triangle';

  constructor(
    public color: Figure['color'],
    public a: number,
    public b: number,
    public c: number,
  ) {
    const arrOfSides = [a, b, c];

    arrOfSides.forEach((side) => {
      if (side <= 0) {
        throw new Error('your error message');
      }
    });

    const longestSide = Math.max(...arrOfSides);
    const total = arrOfSides.reduce((acc, num) => acc + num, 0);
    const twoSides = total - longestSide;

    if (twoSides <= longestSide) {
      throw new Error('your error message');
    }
  }

  getArea(): number {
    const p = (this.a + this.b + this.c) / 2;
    const pa = p - this.a;
    const pb = p - this.b;
    const pc = p - this.c;

    return Math.floor(Math.sqrt(p * pa * pb * pc) * 100) / 100;
  }
}

export class Circle implements Figure {
  readonly shape = 'circle';

  constructor(
    public color: Figure['color'],
    public radius: number,
  ) {
    if (radius <= 0) {
      throw new Error('your error message');
    }
  }

  getArea(): number {
    return Math.floor(Math.PI * this.radius * this.radius * 100) / 100;
  }
}

export class Rectangle implements Figure {
  readonly shape = 'rectangle';

  constructor(
    public color: Figure['color'],
    public width: number,
    public height: number,
  ) {
    if (width <= 0 || height <= 0) {
      throw new Error('your error message');
    }
  }

  getArea(): number {
    return Math.floor(this.width * this.height * 100) / 100;
  }
}

export function getInfo(figure: Figure): string {
  const shape = figure.shape;
  const color = figure.color;
  const area = figure.getArea();

  return `A ${color} ${shape} - ${area}`;
}
