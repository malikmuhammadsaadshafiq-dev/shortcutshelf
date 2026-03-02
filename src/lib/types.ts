export interface Shortcut {
  id: string;
  url: string;
  title: string;
  description: string;
  minIosVersion: number;
  maxIosVersion: number;
  status: 'active' | 'broken' | 'unknown';
  lastVerifiedAt: string;
  httpStatusCode: number;
  curatorId: string;
  tags: string[];
  sourceText: string;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  curatorId: string;
  isPublic: boolean;
  shareableSlug: string;
  markdownTemplate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Curator {
  id: string;
  email: string;
  username: string;
  notificationPreferences: Record<string, unknown>;
  apiKey: string;
  createdAt: string;
}

export interface ValidationLog {
  id: string;
  shortcutId: string;
  httpStatusCode: number;
  responseTime: number;
  isValid: boolean;
  checkedAt: string;
}

export interface BulkOperation {
  id: string;
  type: 'validate' | 'categorize' | 'export';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  inputData: Record<string, unknown>;
  resultData: Record<string, unknown>;
  startedAt: string;
  completedAt: string;
  curatorId: string;
}