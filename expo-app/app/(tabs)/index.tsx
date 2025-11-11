import { TableNative } from "@/components/schools/TableNative";
import { TableWeb } from "@/components/schools/TableWeb";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SkeletonText } from "@/components/ui/skeleton";
import { useSchool } from "@/hooks/useSchool";
import { Link } from "expo-router";
import { PlusCircleIcon } from "lucide-react-native";
import { Platform } from "react-native";

export default function SchoolScreen() {
  const { data: schools, isLoading } = useSchool();

  return isLoading ? (
    <SkeletonText className="h-16 w-full p-2" _lines={12} />
  ) : (
    <Box className="p-2 gap-4">
      <Link href="/school/new" asChild>
        <Button className="w-48 self-end">
          <ButtonText>Nova Escola</ButtonText>
          <Icon as={PlusCircleIcon} className="text-white dark:text-black" />
        </Button>
      </Link>
      {Platform.OS === "web" ? (
        <TableWeb schools={schools} />
      ) : (
        <TableNative schools={schools} />
      )}
    </Box>
  );
}
