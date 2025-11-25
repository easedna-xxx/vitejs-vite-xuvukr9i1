
export interface ObjectiveSpec {
  id: string;
  category: string; // Changed from enum to string to allow dynamic editing
  item: string; 
  definition: string;
  value: string;
  target: string;
  remark: string;
}

// New dimensions for Bench Testing
export type EnvState = '亮室' | '暗室' | '静音室';
export type UserState = '静态' | '动态'; // Head movement
export type ProductState = '静态' | '动态'; // Vibration/Bench movement
export type SceneState = '静态' | '动态'; // Content

export interface SubjectiveSpec {
  id: string;
  category: string; // New: Grouping for subjective specs
  dimension: string;
  criteria: string;
  method: string;
  acceptanceLevel: string;
  // Changed to arrays to support multiple selection (e.g., Bright AND Dark room)
  envState: EnvState[];
  userState: UserState[];
  productState: ProductState[];
  sceneState: SceneState[];
}

export type TabView = 'objective' | 'subjective';
