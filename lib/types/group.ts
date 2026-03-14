export type GroupRecord = {
  id: string;
  name: string;
  defaultPeriodMinutes: number;
  coaches: string[];
  managers: string[];
  createdAt: string;
};

export type TeamRecord = {
  id: string;
  name: string;
  groupId: string;
  coaches: string[];
  managers: string[];
  createdAt: string;
};

export type GroupFormPayload = {
  name: string;
  defaultPeriodMinutes: number;
  coaches: string[];
  managers: string[];
};

export type TeamFormPayload = {
  name: string;
  groupId: string;
  coaches: string[];
  managers: string[];
};
