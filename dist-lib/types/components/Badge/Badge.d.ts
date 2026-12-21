import type { HTMLAttributes } from 'react';
import './Badge.css';
export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info';
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
}
export declare function Badge({ variant, children, className, ...props }: BadgeProps): import("react").JSX.Element;
//# sourceMappingURL=Badge.d.ts.map