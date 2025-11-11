import { ScrollView } from "react-native";
import { Table, TableBody, TableData, TableRow } from "../ui/table";

import { Link } from "expo-router";
import { ModalDeleteClass } from "./ModalDeleteClass";
import { Class } from "@/types";
import { ClassTableHeader } from "./ClassTableHeader";

interface TableProps {
  classes: Class[] | undefined;
}

export function TableWeb({ classes }: TableProps) {
  return (
    <ScrollView>
      <Table className="w-full">
        <ClassTableHeader />
        <TableBody>
          {classes &&
            classes.map(({ id, name, school }, index) => (
              <TableRow
                key={id}
                className={index % 2 !== 0 ? "bg-slate-50" : "bg-white"}
              >
                <Link href={`/class/${id}`} asChild>
                  <TableData className="cursor-pointer">
                    {id} - {name}
                  </TableData>
                </Link>
                <TableData className="text-center">
                  {school ? school.name : "-"}
                </TableData>
                <TableData className="flex gap-4 justify-end">
                  <ModalDeleteClass classId={id} className={name} />
                </TableData>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </ScrollView>
  );
}
