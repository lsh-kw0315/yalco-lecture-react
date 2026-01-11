import type React from "react";

export interface InfoCardProps {
  title?: string;
  content?: string;
  author?: string;
}

export interface ProductCardProps {
  name?: string;
  price?: number;
  formatPrice: (i: number) => string;
}

export interface CardLayoutProps {
  title: string;
  children: React.ReactNode;
}

export interface SimpleCardProps {
  title: string;
  content: string;
}

export interface ConditionalCardType {
  disabled: boolean;
}
