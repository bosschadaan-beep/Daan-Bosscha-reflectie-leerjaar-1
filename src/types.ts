export interface SkillMeasurement {
  name: string;
  zeroMeting: number;
  semester1: number;
  semester2: number;
  description?: string;
}

export interface ChallengeBlock {
  block: string;
  title: string;
  description: string;
  focus: string[];
  results?: {
    voldaan: number;
    nietVoldaan: number;
    eindcijfer: number | string;
  };
}

export interface ReflectionBlock {
  emoji: string;
  type: string;
  title: string;
  text: string;
}

export interface InterestMoment {
  period: string;
  description: string;
}

export interface SmartTarget {
  text: string;
}
