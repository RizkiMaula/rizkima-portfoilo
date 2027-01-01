import type { ComponentProps } from 'react';

interface ButtonLinkProps extends ComponentProps<'a'> {
  variant?: 'solid' | 'outline';
}

const variants = {
  solid: 'border-accent bg-accent text-on-accent hover:border-ink hover:bg-ink hover:text-page',
  outline: 'border-ink hover:bg-ink hover:text-page',
};

const ButtonLink = ({ variant = 'solid', className = '', ...props }: ButtonLinkProps) => (
  <a
    className={`inline-block border-2 px-5 py-2.5 font-semibold ${variants[variant]} ${className}`}
    {...props}
  />
);

export default ButtonLink;
