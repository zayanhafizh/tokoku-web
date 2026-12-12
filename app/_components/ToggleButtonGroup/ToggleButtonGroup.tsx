import { Button, ButtonGroupProps, MantineSize } from "@mantine/core";

export type ToggleButtonOption<T extends string> = {
  value: T;
  label: string;
};

type Props<T extends string> = Omit<ButtonGroupProps, "children" | "onChange"> & {
  data: ToggleButtonOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: MantineSize;
  fullWidth?: boolean;
};

export default function ToggleButtonGroup<T extends string>({
  data,
  value,
  onChange,
  size = "sm",
  fullWidth,
  ...groupProps
}: Props<T>) {
  return (
    <Button.Group {...groupProps} w={fullWidth ? "100%" : groupProps.w}>
      {data.map((option) => {
        const isActive = option.value === value;

        return (
          <Button
            key={option.value}
            size={size}
            variant={isActive ? "filled" : "default"}
            fullWidth={fullWidth}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Button>
        );
      })}
    </Button.Group>
  );
}
