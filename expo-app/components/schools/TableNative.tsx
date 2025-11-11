import { School } from "@/types";
import { Table, TableData, TableRow } from "../ui/table";
import { FlatList } from "react-native";
import { Link } from "expo-router";
import { ModalDeleteSchool } from "./ModalDeleteSchool";
import { SchoolTableHeader } from "./SchoolTableHeader";

interface TableProps {
  schools: School[] | undefined;
}

export function TableNative({ schools }: TableProps) {
  return (
    <Table className="max-w-full pb-4 mb-4">
      <SchoolTableHeader />
      <FlatList
        data={schools}
        renderItem={({ item: { id, name, classCount }, index }) => (
          <TableRow className={index % 2 !== 0 ? "bg-slate-50" : "bg-white"}>
            <Link href={`/school/${id}`} asChild>
              <TableData>{name}</TableData>
            </Link>
            <TableData className="text-center">{classCount}</TableData>
            <TableData className="ml-auto">
              <ModalDeleteSchool schoolId={id} schoolName={name} />
            </TableData>
          </TableRow>
        )}
      />
    </Table>
  );
}
