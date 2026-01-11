import type { UserAction, UserState } from "../type";

export const initialState: UserState = {
  name: "",
  year: 0,
  warning: "",
};

export function userReducer(state: UserState, action: UserAction) {
  switch (action.type) {
    case "SET_NAME": {
      return {
        ...state,
        name: action.payload.trim().toLowerCase(),
      };
    }
    case "SET_YEAR": {
      const age = new Date().getFullYear() - action.payload;
      if (age < 18) {
        return {
          ...state,
          warning: "Must be at least 18 yrs old!",
        };
      }
      return {
        ...state,
        year: action.payload,
        warning: "",
      };
    }
    case "RESET": {
      return init(action.payload);
    }
    default:
      throw new Error("Unknown action type");
  }
}

export function init(externalData: UserState) {
  return {
    ...initialState,
    name: externalData.name,
    year: externalData.year,
  };
}
