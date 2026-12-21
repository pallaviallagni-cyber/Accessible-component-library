import type { InputHTMLAttributes } from 'react';
import './Input.css';
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}
export declare function Input({ label, error, id, required, ...props }: InputProps): import("react").JSX.Element;
//# sourceMappingURL=Input.d.ts.map