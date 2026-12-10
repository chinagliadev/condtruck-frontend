import toast from "react-hot-toast";
import { FEEDBACK_CODE } from "../constants/TipoErro";

const ESTILOS = {
  [FEEDBACK_CODE.SUCCESS]: "bg-green-600 text-white",
  [FEEDBACK_CODE.WARNING]: "bg-yellow-500 text-white",
  [FEEDBACK_CODE.ERROR]: "bg-red-600 text-white",
  [FEEDBACK_CODE.INFO]: "bg-blue-600 text-white",
};

export function notificacaoToast(
  mensagem = "Informe a mensagem por favor!",
  tipo = FEEDBACK_CODE.INFO
) {
  const tipoValido = ESTILOS[tipo] ? tipo : FEEDBACK_CODE.INFO;

  toast.custom(
    (t) => (
      <div
        className={`
          ${ESTILOS[tipoValido]}
          flex items-start sm:items-center gap-3
          w-[calc(100vw-2rem)] sm:w-auto
          sm:min-w-80 sm:max-w-md
          p-3 sm:p-4
          rounded-xl shadow-xl
          transition-all duration-300
          break-words
          ${
            t.visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2"
          }
        `}
      >
        <p className="flex-1 min-w-0 text-sm sm:text-base font-medium break-words">
          {mensagem}
        </p>

        <button
          onClick={() => toast.dismiss(t.id)}
          className="shrink-0 text-xl leading-none opacity-70 hover:opacity-100 transition-opacity"
          aria-label="Fechar notificação"
        >
          ×
        </button>
      </div>
    ),
    {
      duration: 4000,
      position: "top-center",
    }
  );
}