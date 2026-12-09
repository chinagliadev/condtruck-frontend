
import React from "react"
import { CalendarIcon } from "lucide-react"
import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover"
import { formatarIso, hojeIso } from "../utils/DataUtil"

export default function FiltroPeriodo({
  dataInicio,
  dataFim,
  onChange,
  className = ""
}) {
  const periodoSelecionado = {
    from: dataInicio ? parseISO(dataInicio) : undefined,
    to: dataFim ? parseISO(dataFim) : undefined,
  }

  function formatarData(data) {
    return format(data, "dd/MM/yyyy")
  }

  function obterLabelPeriodo() {
    if (!periodoSelecionado.from) {
      return "Selecione o período"
    }

    if (dataInicio === dataFim) {
      return formatarData(periodoSelecionado.from)
    }

    return `${formatarData(periodoSelecionado.from)} - ${formatarData(periodoSelecionado.to)}`
  }

  function handleSelecionarPeriodo(periodo) {
    if (!periodo?.from) {
      const dataAtual = hojeIso()

      onChange({
        dataInicio: dataAtual,
        dataFim: dataAtual
      })

      return
    }

    const dataInicioSelecionada = formatarIso(periodo.from)
    const dataFimSelecionada = periodo.to
      ? formatarIso(periodo.to)
      : dataInicioSelecionada

    onChange({
      dataInicio: dataInicioSelecionada,
      dataFim: dataFimSelecionada
    })
  }

  return (
    <Popover>
      <PopoverTrigger
        type="button"
        className={`flex items-center gap-2 border border-gray-300 p-2 lg:p-1 rounded-md bg-white text-left text-sm text-gray-700 hover:bg-gray-50 cursor-pointer ${className}`}
      >
        <CalendarIcon size={16} />
        {obterLabelPeriodo()}
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          locale={ptBR}
          numberOfMonths={2}
          defaultMonth={periodoSelecionado.from}
          selected={periodoSelecionado}
          onSelect={handleSelecionarPeriodo}
        />
      </PopoverContent>
    </Popover>
  )
}
