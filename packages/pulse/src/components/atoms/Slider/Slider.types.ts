type SliderScale = {
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  /** Show the current value beside the label. */
  showValue?: boolean;
  /** Formats the visible and announced value. */
  formatValue?: (value: number) => string;
  disabled?: boolean;
  testID?: string;
};
export type SliderProps = SliderScale & {
  value?: number;
  /** Initial value for uncontrolled use. */
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Adds increment and decrement buttons for precise entry. */
  showStepper?: boolean;
};
export type RangeSliderProps = SliderScale & {
  /** Lower and upper values. */
  value: [number, number];
  onChange: (value: [number, number]) => void;
};
