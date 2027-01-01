import React from "react";
import { Card, CardBody } from "./Card";
import type { CardProps } from "./Card.types";
import { HStack, Heading, Text } from "../../foundations";

export type SectionCardProps = Omit<CardProps, "onPress"> &
  React.PropsWithChildren<{
    title?: string;
    description?: string;
    /** Trailing header control, such as a "See all" link. */
    action?: React.ReactNode;
  }>;

export function SectionCard({
  title,
  description,
  action,
  children,
  ...props
}: SectionCardProps) {
  return (
    <Card padding={0} {...props}>
      <CardBody>
        {(title !== undefined || action !== undefined) && (
          <HStack
            align="center"
            justify="space-between"
            gap={8}
            style={{ flexWrap: "wrap" }}
          >
            {title !== undefined && <Heading variant="title">{title}</Heading>}
            {action}
          </HStack>
        )}
        {description !== undefined && <Text muted>{description}</Text>}
        {children}
      </CardBody>
    </Card>
  );
}
