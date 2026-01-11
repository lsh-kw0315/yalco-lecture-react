export interface CountProps {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

export interface ToggleProps {
  isOn: boolean;
  toggle: React.MouseEventHandler<HTMLButtonElement>;
}
