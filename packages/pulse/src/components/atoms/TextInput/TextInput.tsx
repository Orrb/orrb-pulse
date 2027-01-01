import React from "react";
import { TextInput as NativeInput, Platform } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import { useTheme } from "../../../theme";
import {
  Stack,
  Label,
  Surface,
  HStack,
  ErrorText,
  Caption,
} from "../../foundations";
import { textInputStyles } from "./TextInput.styles";
import type { TextInputProps } from "./TextInput.types";
export const TextInput = React.forwardRef<NativeInput, TextInputProps>(
  function TextInput(
    {
      label,
      error,
      helper,
      leading,
      trailing,
      style,
      editable = true,
      disabled = false,
      readOnly = false,
      required = false,
      showCount = false,
      size = "medium",
      children,
      ...props
    },
    ref,
  ) {
    const t = useTheme();
    const [focus, setFocus] = React.useState(false);
    const [typed, setTyped] = React.useState(props.defaultValue ?? "");
    const blocked = disabled || !editable;
    const text = props.value ?? typed;
    const accessibleName = props.accessibilityLabel ?? label;
    return (
      <Stack gap={6}>
        {label && (
          <Label>
            {label}
            {required && <Label tone="error"> *</Label>}
          </Label>
        )}
        <Surface
          padding={0}
          radius={primitive.radius.md}
          style={{
            borderWidth: 1.5,
            borderColor: error
              ? t.palette.error
              : focus
                ? t.palette.primary
                : t.semantic.controlBorder,
            backgroundColor: readOnly ? t.palette.muted : t.palette.surface,
            opacity: blocked ? 0.55 : 1,
          }}
        >
          <HStack
            gap={8}
            style={[
              textInputStyles.row,
              size === "small" ? textInputStyles.small : undefined,
            ]}
          >
            {leading}
            <NativeInput
              ref={ref}
              {...props}
              children={Platform.OS === "web" ? undefined : children}
              editable={!blocked && !readOnly}
              accessibilityLabel={
                required && accessibleName
                  ? accessibleName + ", required"
                  : accessibleName
              }
              accessibilityState={{ disabled: blocked }}
              aria-invalid={Platform.OS === "web" && error ? true : undefined}
              onChangeText={(value) => {
                setTyped(value);
                props.onChangeText?.(value);
              }}
              accessibilityHint={error ?? helper}
              placeholderTextColor={t.palette.secondary}
              onFocus={(e) => {
                setFocus(true);
                props.onFocus?.(e);
              }}
              onBlur={(e) => {
                setFocus(false);
                props.onBlur?.(e);
              }}
              style={[textInputStyles.input, { color: t.palette.text }, style]}
            />
            {trailing}
          </HStack>
        </Surface>
        {(error || helper || showCount) && (
          <HStack justify="space-between" align="flex-start">
            {error ? (
              <ErrorText variant="caption" style={{ flex: 1 }}>
                {error}
              </ErrorText>
            ) : (
              <Caption style={{ flex: 1 }}>{helper}</Caption>
            )}
            {showCount && (
              <Caption tabular>
                {text.length}
                {props.maxLength ? "/" + props.maxLength : ""}
              </Caption>
            )}
          </HStack>
        )}
      </Stack>
    );
  },
);
