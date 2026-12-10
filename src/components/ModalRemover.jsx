import React from "react";
import { Trash, X } from "lucide-react";

export default function ModalRemover({
  open,
  onClose,
  onConfirm,
  nome,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl">

        <div className="flex items-center justify-between py-4 px-5 ">
          <div className="flex items-center gap-3">
            <div className=" text-red-700 ">
              <Trash size={20} />
            </div>

            <h2 className="text-base md:text-base font-bold text-gray-800">
              Remover Registro
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="py-2 px-5">
          <p className="text-gray-600 text-xs md:text-base">
            Tem certeza que deseja remover
            {nome && (
              <>
                {" "}
                <strong className="text-gray-800">{nome}</strong>
              </>
            )}
            ?
          </p>

          <p className="font-bold text-xs md:text-md mt-2 text-red-900">
            Essa ação não poderá ser desfeita.
          </p>
        </div>

        <div className="flex justify-end gap-3 p-2">
          <button
            type="button"
            onClick={onClose}
            className=" p-2 rounded-md border border-gray-300 text-xs text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="p-2 rounded-md bg-red-800 text-white text-xs hover:bg-red-700 transition-colors disabled:opacity-50 cursor-pointer "
          >
            Remover morador
          </button>
        </div>

      </div>
    </div>
  );
}