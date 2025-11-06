export type TaskPayload = {
  title: string;
  description: string;
};

export type TaskEditPayload = {
  title?: string;
  description?: string;
  is_completed?: boolean;
};
