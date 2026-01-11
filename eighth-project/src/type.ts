export type UserAction =
  | {
      type: "SET_NAME";
      payload: string;
    }
  | {
      type: "SET_YEAR";
      payload: number;
    }
  | {
      type: "RESET";
      payload: UserState;
    };

export interface UserState {
  name: string;
  year: number;
  warning?: string;
}

export type CountAction =
  | {
      type: "INC";
      payload: {
        value: number;
      };
      meta: { x: number; y: number };
    }
  | {
      type: "DEC";
      payload: {
        value: number;
      };
      meta: { x: number; y: number };
    };

export interface CountState {
  count: number;
}
