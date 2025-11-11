import { TableHead, TableHeader, TableRow } from "../ui/table";

export function SchoolTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Nome</TableHead>
        <TableHead className="text-center">Quant. Turmas</TableHead>
        <TableHead className="text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
  );
}
