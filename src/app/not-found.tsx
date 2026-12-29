import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppContext";

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20 md:py-28 text-center space-y-6">
      <p className="font-serif text-[64px] sm:text-[80px] font-semibold text-gold leading-none">
        404
      </p>
      <h1 className="font-serif text-[32px] sm:text-[42px] font-semibold text-bordo leading-tight">
        Esta página não foi encontrada
      </h1>
      <p className="text-[19px] text-ink-muted max-w-[46ch] mx-auto">
        O endereço pode ter sido digitado de forma incorreta. Você pode voltar
        para o início ou falar diretamente com nossa equipe no WhatsApp.
      </p>
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[54px] px-7 rounded-lg bg-bordo hover:bg-bordo-hover text-white font-semibold text-[18px] transition-colors duration-150"
          href="/"
        >
          Voltar para a página inicial
        </Link>
        <WhatsAppButton label="Falar no WhatsApp" size="large" />
      </div>
    </section>
  );
}
