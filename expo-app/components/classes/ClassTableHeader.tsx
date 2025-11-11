import { TableHead, TableHeader, TableRow } from "../ui/table";

export function ClassTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Nome</TableHead>
        <TableHead className="text-center">Pertence à escola</TableHead>
        <TableHead className="text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
  );
}
