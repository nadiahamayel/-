
export enum AppSection {
  Overview = 'overview',
  Causes = 'causes',
  Distribution = 'distribution',
  Impact = 'impact',
  Safety = 'safety',
  Assistant = 'assistant',
  InteractiveMap = 'map',
  Simulator = 'simulator',
  LessonDesigner = 'lesson-designer'
}

export type Language = 'ar' | 'en';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GroundingLink {
  title: string;
  uri: string;
}
