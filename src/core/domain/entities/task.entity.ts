export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

export interface TaskProps {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class Task {
  private constructor(private props: TaskProps) {}

  static create(props: Omit<TaskProps, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const now = new Date();
    return new Task({
      ...props,
      id: this.generateId(),
      createdAt: now,
      updatedAt: now,
    });
  }

  static fromPersistence(props: TaskProps): Task {
    return new Task(props);
  }

  private static generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  get id(): string {
    return this.props.id;
  }

  get title(): string {
    return this.props.title;
  }

  get description(): string {
    return this.props.description;
  }

  get status(): TaskStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  updateTitle(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error('Title cannot be empty');
    }
    this.props.title = title.trim();
    this.props.updatedAt = new Date();
  }

  updateDescription(description: string): void {
    this.props.description = description;
    this.props.updatedAt = new Date();
  }

  updateStatus(status: TaskStatus): void {
    this.props.status = status;
    this.props.updatedAt = new Date();
  }

  toJSON(): TaskProps {
    return { ...this.props };
  }
}
