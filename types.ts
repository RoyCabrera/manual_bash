
export interface Flag {
  flag: string;
  meaning: string;
}

export interface Example {
  title: string;
  description: string;
  code: string;
  flags?: Flag[];
  output?: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  examples: Example[];
  proTip?: string;
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  color: string;
  topics: Topic[];
}

export type CategoryLevel = '🟢 Básico' | '🟡 Intermedio' | '🔴 Avanzado';
