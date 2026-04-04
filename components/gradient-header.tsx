interface GradientHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function GradientHeader({ title, subtitle, children }: GradientHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-800 to-violet-950 p-8">
      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-white">{title}</h1>
        {subtitle && (
          <p className="mt-2 text-lg text-white/80 max-w-2xl">{subtitle}</p>
        )}
        {children}
      </div>
      <div className="absolute right-0 top-0 h-full w-full bg-gradient-to-l from-purple-600 to-pink-600 opacity-50 blur-lg" />
    </div>
  );
}