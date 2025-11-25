import Header from "../landing/Header";

export default function HeaderExample() {
  return (
    <div className="bg-background min-h-[200px]">
      <Header />
      <div className="pt-20 px-4 text-center text-muted-foreground">
        Scroll para ver o efeito do header
      </div>
    </div>
  );
}
