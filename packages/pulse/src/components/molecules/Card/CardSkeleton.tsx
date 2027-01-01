import React from "react";
import { primitive } from "@orrb/pulse-designkit";
import { Skeleton } from "../../display";
import { Card, CardBody, CardMedia } from "./Card";
import type { CardProps } from "./Card.types";

export type CardSkeletonProps = Omit<
  CardProps,
  "onPress" | "variant" | "accessibilityLabel"
> &
  React.PropsWithChildren<{
    /** Shows placeholders while true; renders children once loading completes. */
    loading?: boolean;
    /** Width divided by height of the media placeholder. */
    aspectRatio?: number;
    lines?: 1 | 2 | 3;
  }>;

export function CardSkeleton({
  loading = true,
  aspectRatio = 1.6,
  lines = 2,
  children,
  ...props
}: CardSkeletonProps) {
  if (!loading) return <>{children}</>;
  return (
    <Card
      padding={0}
      {...props}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <CardMedia aspectRatio={aspectRatio} />
      <CardBody>
        <Skeleton height={primitive.spacing.lg} width="60%" />
        {Array.from({ length: lines }, (_, index) => (
          <Skeleton
            key={index}
            height={primitive.spacing.md}
            width={index === lines - 1 ? "40%" : "80%"}
          />
        ))}
      </CardBody>
    </Card>
  );
}
