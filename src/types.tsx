export interface Operator {
    id: number;
    firstName: string;
    lastName: string;
    opsCompleted: number;
    reliability: number;
    endorsements: string[];
}

export interface OpItem {
    opId: number;
    publicId: string;
    opTitle: string;
    opDate: string;
    filledQuantity: number;
    operatorsNeeded: number;
    startTime: string;
    endTime: string;
    estTotalHours: number;
    checkInCode: string;
    checkOutCode: string;
    checkInExpirationTime: string;
    checkOutExpirationTime: string;
    operators: Operator[];
  }

export type CheckState = {
    checkIn?: string;
    checkOut?: string;
  };

export type ChecksByOp = Record<number, Record<number, CheckState>>;


export type Operation = {
  id: string;
  title: string;
  publicId: string;
  operatorsNeeded: number;
  startTime: string;
  endTime: string;
  operators: Operator[];
};

export interface DataGridComponentProps {
  ops: Operator[];
  checkins: Record<string, 'in' | 'out'>;
  onToggle: (id: string, checked: boolean) => void;
}