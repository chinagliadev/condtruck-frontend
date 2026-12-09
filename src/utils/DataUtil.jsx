import { format } from "date-fns"

export const formatarIso = (data) => format(data, "yyyy-MM-dd")
export const hojeIso = () => formatarIso(new Date())