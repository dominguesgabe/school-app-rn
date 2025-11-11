import { ScrollView } from "react-native";
import { Table, TableBody, TableData, TableRow } from "../ui/table";
import { SchoolTableHeader } from "./SchoolTableHeader";
import { Link } from "expo-router";
import { ModalDeleteSchool } from "./ModalDeleteSchool";
import { School } from "@/types";

interface TableProps {
  schools: School[] | undefined;
}

export function TableWeb({ schools }: TableProps) {
  return (
    <ScrollView>
      <Table className="w-full">
        <SchoolTableHeader />
        <TableBody>
          {schools &&
            schools.map(({ id, name, classCount }, index) => (
              <TableRow
                key={id}
                className={index % 2 !== 0 ? "bg-slate-50" : "bg-white"}
              >
                <Link href={`/school/${id}`} asChild>
                  <TableData className="cursor-pointer">
                    {id} - {name}
                  </TableData>
                </Link>
                <TableData className="text-center">{classCount}</TableData>
                <TableData className="flex gap-4 justify-end">
                  <ModalDeleteSchool schoolId={id} schoolName={name} />
                </TableData>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </ScrollView>
  );
}
