import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    children: ReactNode;
}
export declare function Card({ title, children, className, ...props }: CardProps): import("react").JSX.Element;
//# sourceMappingURL=Card.d.ts.map