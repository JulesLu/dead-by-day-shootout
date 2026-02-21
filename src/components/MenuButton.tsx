interface MenuButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

const MenuButton = ({ children, onClick, variant = 'secondary' }: MenuButtonProps) => {
  const base =
    'w-full font-display text-xl uppercase tracking-[0.2em] py-4 px-6 rounded transition-all duration-200 active:scale-95 scratched-overlay border';

  const variants = {
    primary:
      'bg-primary text-primary-foreground border-blood-glow glow-red hover:brightness-125',
    secondary:
      'metal-surface text-foreground border-metal-light hover:border-muted-foreground hover:bg-metal-light',
  };

  return (
    <button className={`${base} ${variants[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default MenuButton;
