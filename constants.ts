
import { ShapeType, Level } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Màn 1: Góc Học Tập Xinh Xắn",
    description: "Hãy tìm các đồ vật có hình cơ bản trong phòng học của bé nhé!",
    sceneBackground: "bg-amber-50",
    objects: [
      {
        id: 'clock',
        name: 'Đồng hồ treo tường',
        shapeType: ShapeType.CIRCLE,
        x: 42, y: 12, width: 80, height: 80,
        color: '#f87171',
        path: 'M 40 0 A 40 40 0 1 1 39.99 0 Z'
      },
      {
        id: 'book',
        name: 'Quyển sách Toán 1',
        shapeType: ShapeType.RECTANGLE,
        x: 15, y: 55, width: 100, height: 130,
        color: '#60a5fa',
        path: 'M 0 0 L 100 0 L 100 130 L 0 130 Z'
      },
      {
        id: 'frame',
        name: 'Khung ảnh kỷ niệm',
        shapeType: ShapeType.SQUARE,
        x: 72, y: 25, width: 110, height: 110,
        color: '#fbbf24',
        path: 'M 0 0 L 110 0 L 110 110 L 0 110 Z'
      }
    ],
    requiredShapes: ['clock', 'book', 'frame']
  },
  {
    id: 2,
    title: "Màn 2: Ngôi Nhà Của Bé",
    description: "Xung quanh ngôi nhà có rất nhiều hình học ẩn giấu đấy!",
    sceneBackground: "bg-sky-50",
    objects: [
      {
        id: 'roof',
        name: 'Mái nhà đỏ tươi',
        shapeType: ShapeType.TRIANGLE,
        x: 35, y: 15, width: 240, height: 120,
        color: '#e11d48',
        path: 'M 120 0 L 240 120 L 0 120 Z'
      },
      {
        id: 'door',
        name: 'Cửa ra vào gỗ',
        shapeType: ShapeType.RECTANGLE,
        x: 46, y: 62, width: 70, height: 110,
        color: '#92400e',
        path: 'M 0 0 L 70 0 L 70 110 L 0 110 Z'
      },
      {
        id: 'sun',
        name: 'Ông mặt trời tỏa sáng',
        shapeType: ShapeType.CIRCLE,
        x: 82, y: 8, width: 80, height: 80,
        color: '#fbbf24',
        path: 'M 40 0 A 40 40 0 1 1 39.99 0 Z'
      },
       {
        id: 'window_sq',
        name: 'Cửa sổ vuông',
        shapeType: ShapeType.SQUARE,
        x: 18, y: 65, width: 80, height: 80,
        color: '#38bdf8',
        path: 'M 0 0 L 80 0 L 80 80 L 0 80 Z'
      }
    ],
    requiredShapes: ['sun', 'roof', 'door', 'window_sq']
  },
  {
    id: 3,
    title: "Màn 3: Công Viên Xanh",
    description: "Chuyến dã ngoại bắt đầu! Hãy tìm các đồ vật quen thuộc nào.",
    sceneBackground: "bg-emerald-50",
    objects: [
      {
        id: 'soccer_ball',
        name: 'Quả bóng đá',
        shapeType: ShapeType.CIRCLE,
        x: 15, y: 78, width: 70, height: 70,
        color: '#ffffff',
        path: 'M 35 0 A 35 35 0 1 1 34.99 0 Z'
      },
      {
        id: 'traffic_sign',
        name: 'Biển báo giao thông',
        shapeType: ShapeType.TRIANGLE,
        x: 65, y: 35, width: 80, height: 80,
        color: '#facc15',
        path: 'M 40 0 L 80 80 L 0 80 Z'
      },
      {
        id: 'park_bench',
        name: 'Ghế băng công viên',
        shapeType: ShapeType.RECTANGLE,
        x: 45, y: 75, width: 160, height: 45,
        color: '#1e293b',
        path: 'M 0 0 L 160 0 L 160 45 L 0 45 Z'
      },
      {
        id: 'pizza_slice',
        name: 'Miếng bánh Pizza',
        shapeType: ShapeType.TRIANGLE,
        x: 78, y: 80, width: 50, height: 50,
        color: '#f97316',
        path: 'M 25 0 L 50 50 L 0 50 Z'
      },
      {
        id: 'gift_box',
        name: 'Hộp quà vuông',
        shapeType: ShapeType.SQUARE,
        x: 35, y: 82, width: 60, height: 60,
        color: '#ec4899',
        path: 'M 0 0 L 60 0 L 60 60 L 0 60 Z'
      }
    ],
    requiredShapes: ['soccer_ball', 'traffic_sign', 'park_bench', 'gift_box', 'pizza_slice']
  }
];
