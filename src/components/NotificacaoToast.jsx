import toast from "react-hot-toast";
import { FEEDBACK_CODE } from "../constants/TipoErro";

const ESTILOS = {
  [FEEDBACK_CODE.SUCCESS]: "bg-green-600 text-white",
  [FEEDBACK_CODE.WARNING]: "bg-yellow-500 text-white",
  [FEEDBACK_CODE.ERROR]: "bg-red-600 text-white",
  [FEEDBACK_CODE.INFO]: "bg-blue-600 text-white",
};

export function notificacaoToast(mensagem="Informe a mensagem por favor !", tipo = FEEDBACK_CODE.INFO) {
  const tipoValido = ESTILOS[tipo] ? tipo : FEEDBACK_CODE.INFO;

  toast.custom(
    (t) => (
      <div
        className={`${ESTILOS[tipoValido]} flex items-center gap-4 p-2 min-w-10 max-w-2xl rounded-xl shadow-xl transition-all duration-300 ${
          t.visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <p className="flex-1 text-md font-medium">{mensagem}</p>
        <button
          onClick={() => toast.dismiss(t.id)}
          className="text-2xl leading-none opacity-70 hover:opacity-100"
        >
          ×
        </button>
      </div>
    ),
    { duration: 4000 }
  );
}