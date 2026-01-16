
export enum ShapeType {
  SQUARE = 'Hình vuông',
  CIRCLE = 'Hình tròn',
  TRIANGLE = 'Hình tam giác',
  RECTANGLE = 'Hình chữ nhật'
}

export interface GameObject {
  id: string;
  name: string;
  shapeType: ShapeType;
  x: number; // percentage from left
  y: number; // percentage from top
  width: number;
  height: number;
  rotation?: number;
  color: string;
  path: string; // SVG path or instruction
}

export interface Level {
  id: number;
  title: string;
  description: string;
  sceneBackground: string;
  objects: GameObject[];
  requiredShapes: string[]; // Order of discovery
}

export type GameState = 'INTRO' | 'PLAYING' | 'LEVEL_COMPLETE' | 'GAME_OVER';
