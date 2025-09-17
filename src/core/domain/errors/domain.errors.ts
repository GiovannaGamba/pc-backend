export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
  }
}

export class TaskNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Task with id ${id} not found`);
    this.name = 'TaskNotFoundError';
  }
}

export class InvalidTaskDataError extends DomainError {
  constructor(message: string) {
    super(`Invalid task data: ${message}`);
    this.name = 'InvalidTaskDataError';
  }
}
