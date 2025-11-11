import { Class, School } from "@/types";
import { Table, TableData, TableRow } from "../ui/table";
import { FlatList } from "react-native";
import { Link } from "expo-router";
import { ModalDeleteClass } from "./ModalDeleteClass";
import { ClassTableHeader } from "./ClassTableHeader";

interface TableProps {
  classes: Class[] | undefined;
}

export function TableNative({ classes }: TableProps) {
  return (
    <Table className="max-w-full pb-4 mb-4">
      <ClassTableHeader />
      <FlatList
        data={classes}
        renderItem={({ item: { id, name, school }, index }) => (
          <TableRow className={index % 2 !== 0 ? "bg-slate-50" : "bg-white"}>
            <Link href={`/class/${id}`} asChild>
              <TableData>{name}</TableData>
            </Link>
            <TableData className="text-center">
              {school ? school.name : "-"}
            </TableData>
            <TableData className="ml-auto">
              <ModalDeleteClass classId={id} className={name} />
            </TableData>
          </TableRow>
        )}
      />
    </Table>
  );
}
