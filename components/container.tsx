import { cn } from "@/lib/util";

const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) => {
  return (
    <div className={cn("max-w-5xl mx-auto px-2 w-full", className)}>
      {children}
    </div>
  );
};

export default Container;
