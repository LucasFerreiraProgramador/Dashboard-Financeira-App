interface SkeletonPageProps {
  title: string;
}

export default function SkeletonPage({ title }: SkeletonPageProps) {
  return (
    <div className="flex-1 p-8">
      <h1 className="text-2xl font-bold text-foreground mb-6">{title}</h1>
      <div className="card-sync p-8 flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Conteúdo em breve...</p>
      </div>
    </div>
  );
}
