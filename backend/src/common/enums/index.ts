export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  CONSULTANT = 'consultant',
  CLIENT_ADMIN = 'client_admin',
  CLIENT_USER = 'client_user',
}

export enum ProjectStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  IN_PROGRESS = 'in_progress',
  REVIEW = 'review',
  COMPLETED = 'completed',
  ARCHIVED = 'archived',
}

export enum AssessmentType {
  FINANCIAL = 'financial',
  OPERATIONAL = 'operational',
  TECHNOLOGY = 'technology',
  HR_ORGANIZATIONAL = 'hr_organizational',
  RISK_COMPLIANCE = 'risk_compliance',
  STRATEGY_MARKET = 'strategy_market',
  CUSTOM = 'custom',
}

export enum AssessmentStatus {
  NOT_STARTED = 'not_started',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  REVIEWED = 'reviewed',
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  SINGLE_CHOICE = 'single_choice',
  TEXT = 'text',
  NUMBER = 'number',
  RATING = 'rating',
  YES_NO = 'yes_no',
  SCALE = 'scale',
  MATRIX = 'matrix',
  FILE_UPLOAD = 'file_upload',
}

export enum ReportStatus {
  GENERATING = 'generating',
  READY = 'ready',
  FAILED = 'failed',
}

export enum ReportType {
  EXECUTIVE_SUMMARY = 'executive_summary',
  DETAILED_ANALYSIS = 'detailed_analysis',
  COMPARISON = 'comparison',
  TREND_ANALYSIS = 'trend_analysis',
  CUSTOM = 'custom',
}

export enum MaturityLevel {
  INITIAL = 1,
  MANAGED = 2,
  DEFINED = 3,
  QUANTITATIVELY_MANAGED = 4,
  OPTIMIZING = 5,
}

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}
