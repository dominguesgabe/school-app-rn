export interface School {
  id: number;
  name: string;
  address: string;
  classCount: number;
  classes?: Class[];
}

export interface Class {
  id: number;
  name: string;
  shift: string;
  year: number;
}
